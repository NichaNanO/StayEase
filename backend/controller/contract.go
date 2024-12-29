package controller

import (
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"

	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"

	"github.com/jung-kurt/gofpdf"
)

func GetContracts(c *gin.Context) {
	var contracts []entity.Contract

	// เรียกใช้ db configuration
	db := config.DB()

	// ใช้ Preload เพื่อดึงข้อมูลที่เกี่ยวข้อง
	results := db.Preload("Member").Preload("Employee").Preload("Room").Preload("ContractType").Preload("Status").Find(&contracts)

	// ตรวจสอบผลลัพธ์จากการดึงข้อมูล
	if results.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": results.Error.Error()})
		return
	}

	// ตรวจสอบว่ามีข้อมูลหรือไม่
	if len(contracts) == 0 {
		c.JSON(http.StatusOK, gin.H{"message": "ไม่พบข้อมูลสัญญา"})
		return
	}

	// ส่งข้อมูลที่ดึงมาในรูปแบบ JSON
	c.JSON(http.StatusOK, contracts)

	
}


func GetContractByID(c *gin.Context) {
    ID := c.Param("id")
    
    // ตรวจสอบว่า ID ที่รับมาเป็นค่าว่างหรือไม่
    if ID == "" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Contract ID is required"})
        return
    }

    var contract entity.Contract
    db := config.DB()
    // ใช้ Preload เชื่อมโยงข้อมูล
    results := db.Preload("Member").Preload("Employee").Preload("Room").Preload("ContractType").First(&contract, ID)
    
    if results.Error != nil {
        // ตรวจสอบข้อผิดพลาดจากการดึงข้อมูล
        if results.Error.Error() == "record not found" {
            c.JSON(http.StatusNotFound, gin.H{"error": "Contract not found"})
        } else {
            c.JSON(http.StatusInternalServerError, gin.H{"error": results.Error.Error()})
        }
        return
    }

    c.JSON(http.StatusOK, contract)
}

func CreateContract(c *gin.Context) {
	var requestBody struct {
		StartDate      string `json:"start_date"`
		EndDate        string `json:"end_date"`
		MemberID       uint   `json:"member_id"`
		EmployeeID     uint   `json:"employee_id"`
		RoomID         uint   `json:"room_id"`
		ContractTypeID uint   `json:"contract_type_id"`
		StatusID       uint   `json:"status_id"`
		ImageURL       string `json:"image_url"`
		Signature      string `json:"signature"`
	}

	// Bind the incoming JSON to the struct
	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// แปลง start_date และ end_date เป็น time.Time จาก string
	startDate, err := time.Parse("2006-01-02", requestBody.StartDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid start_date format"})
		return
	}

	endDate, err := time.Parse("2006-01-02", requestBody.EndDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid end_date format"})
		return
	}

	// คำนวณ security deposit จาก contract type
	db := config.DB()
	var contractType entity.ContractType
	if err := db.First(&contractType, requestBody.ContractTypeID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Contract type not found"})
		return
	}

	securityDeposit := contractType.MonthlyRent
	if securityDeposit == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid security deposit"})
		return
	}

	contract := entity.Contract{
		StartDate:      startDate,
		EndDate:        endDate,
		MemberID:       requestBody.MemberID,
		EmployeeID:     requestBody.EmployeeID,
		RoomID:         requestBody.RoomID,
		ContractTypeID: requestBody.ContractTypeID,
		StatusID:       0, // ตั้งค่าเป็น 0 ตามที่ต้องการ
		SecurityDeposit: securityDeposit,
		ImageURL:       requestBody.ImageURL,
		Signature:      requestBody.Signature,
	}

	if err := db.Create(&contract).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	
	// สร้างไฟล์ PDF สำหรับสัญญา
	pdf := gofpdf.New("P", "mm", "A4", "")
	pdf.AddPage()
	pdf.SetFont("Arial", "", 12)

	// ใส่ข้อมูลลงใน PDF
	pdf.Cell(40, 10, fmt.Sprintf("Contract ID: %d", contract.ID))
	pdf.Ln(10)
	pdf.Cell(40, 10, fmt.Sprintf("Member: %d", contract.MemberID))
	pdf.Ln(10)
	pdf.Cell(40, 10, fmt.Sprintf("Room: %d", contract.RoomID))
	pdf.Ln(10)
	pdf.Cell(40, 10, fmt.Sprintf("Start Date: %s", contract.StartDate.Format("02-Jan-2006")))
	pdf.Ln(10)
	pdf.Cell(40, 10, fmt.Sprintf("End Date: %s", contract.EndDate.Format("02-Jan-2006")))
	pdf.Ln(10)
	pdf.Cell(40, 10, fmt.Sprintf("Security Deposit: %.2f", contract.SecurityDeposit))

	// สร้างไฟล์ PDF ลงใน server
	pdfOutputFile := fmt.Sprintf("uploads/contracts/contract_%d.pdf", contract.ID)
	err = pdf.OutputFileAndClose(pdfOutputFile) // บันทึก PDF ลงในไฟล์
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create PDF"})
		return
	}

	// บันทึกข้อมูลไฟล์ PDF ลงใน ContractDocument
	contractDocument := entity.ContractDocument{
		FileName:   fmt.Sprintf("contract_%d.pdf", contract.ID),
		UploadDate: time.Now(),
		FileURL:    pdfOutputFile,
		Signature:  requestBody.Signature,
		ContractID: contract.ID,
	}

	if err := db.Create(&contractDocument).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save contract document"})
		return
	}
	fmt.Println("Contract Created:", contract)
	fmt.Println("Contract Document Created:", contractDocument)


	// ส่งไฟล์ PDF URL กลับไปที่ frontend
	c.JSON(http.StatusCreated, gin.H{
		"message":     "Contract created successfully",
		"contract_id": contract.ID,
		"pdf_url":     pdfOutputFile, // ส่ง URL หรือ path ของไฟล์ PDF
	})
}


func UpdateContract(c *gin.Context) {
	var requestBody struct {
		StartDate      string `json:"start_date"`
		EndDate        string `json:"end_date"`
		MemberID       uint   `json:"member_id"`
		EmployeeID     uint   `json:"employee_id"`
		RoomID         uint   `json:"room_id"`
		ContractTypeID uint   `json:"contract_type_id"`
		StatusID       uint   `json:"status_id"`
		ImageURL       string `json:"image_url"`
		Signature      string `json:"signature"`
	}

	// Bind the incoming JSON to the struct
	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// แปลง start_date และ end_date เป็น time.Time จาก string
	startDate, err := time.Parse("2006-01-02", requestBody.StartDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid start_date format"})
		return
	}

	endDate, err := time.Parse("2006-01-02", requestBody.EndDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid end_date format"})
		return
	}

	// คำนวณ security deposit จาก contract type
	db := config.DB()
	var contractType entity.ContractType
	if err := db.First(&contractType, requestBody.ContractTypeID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Contract type not found"})
		return
	}

	securityDeposit := contractType.MonthlyRent
	if securityDeposit == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid security deposit"})
		return
	}

	// หา contract ที่ต้องการอัปเดต
	contractID := c.Param("id")
	var contract entity.Contract
	result := db.First(&contract, contractID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบสัญญา"})
		return
	}

	// อัปเดตค่าที่ต้องการ
	contract.StartDate = startDate
	contract.EndDate = endDate
	contract.MemberID = requestBody.MemberID
	contract.EmployeeID = requestBody.EmployeeID
	contract.RoomID = requestBody.RoomID
	contract.ContractTypeID = requestBody.ContractTypeID
	contract.StatusID = requestBody.StatusID
	contract.SecurityDeposit = securityDeposit
	contract.ImageURL = requestBody.ImageURL
	contract.Signature = requestBody.Signature

	// บันทึกการอัปเดต
	result = db.Save(&contract)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "แก้ไขข้อมูลไม่สำเร็จ"})
		return
	}

	// ส่งคำตอบเมื่ออัปเดตสำเร็จ
	c.JSON(http.StatusOK, gin.H{"message": "แก้ไขข้อมูลสำเร็จ"})
}


func DeleteContract(c *gin.Context) {
	ID := c.Param("id")

	db := config.DB()
	var contract entity.Contract

	if err := db.First(&contract, ID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบสัญญา"})
		return
	}

	if err := db.Delete(&contract).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ลบข้อมูลไม่สำเร็จ"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "ลบข้อมูลสำเร็จ"})
}

func DeleteContractByID(c *gin.Context) {
	ID := c.Param("id")

	db := config.DB()
	var contract entity.Contract

	// ตรวจสอบว่าพบสัญญาหรือไม่
	if err := db.First(&contract, ID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบสัญญา"})
		return
	}

	// ลบข้อมูลสัญญา
	if err := db.Delete(&contract).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ลบข้อมูลไม่สำเร็จ"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "ลบข้อมูลสำเร็จ"})
}
