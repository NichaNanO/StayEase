package controller

import (
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"

	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"

	//"github.com/jung-kurt/gofpdf"
	//"github.com/johnfercher/maroto/pkg/color"
	"github.com/johnfercher/maroto/pkg/consts"
	"github.com/johnfercher/maroto/pkg/pdf"
	"github.com/johnfercher/maroto/pkg/props"
)

func GetContracts(c *gin.Context) {
	var contracts []entity.Contract

	// เรียกใช้ db configuration
	db := config.DB()

	// ใช้ Preload เพื่อดึงข้อมูลที่เกี่ยวข้อง
	results := db.Preload("Member").Preload("Employee").Preload("Room").Preload("Room.RoomType").Preload("ContractType").Preload("Status").Find(&contracts)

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
// ฟังก์ชันดึงข้อมูลจากฐานข้อมูล
func getMemberDetails(db *gorm.DB, memberID uint) (entity.Member, error) {
    var member entity.Member
    if err := db.First(&member, memberID).Error; err != nil {
        return member, err
    }
    return member, nil
}

func getEmployeeDetails(db *gorm.DB, employeeID uint) (entity.Employee, error) {
    var employee entity.Employee
    if err := db.First(&employee, employeeID).Error; err != nil {
        return employee, err
    }
    return employee, nil
}

// ฟังก์ชันดึงข้อมูล Room จากฐานข้อมูล
func getRoomDetails(db *gorm.DB, roomID uint) (entity.Room, error) {
    var room entity.Room
    if err := db.First(&room, roomID).Error; err != nil {
        return room, fmt.Errorf("ไม่พบข้อมูลห้องพัก: %v", err)
    }
    return room, nil
}

func CreateContract(c *gin.Context) {
	var requestBody struct {
		StartDate      string
		EndDate        string
		MemberID       uint   `json:"member_id"`
		EmployeeID     uint   `json:"employee_id"`
		RoomID         uint   `json:"room_id"`
		ContractTypeID uint   `json:"contract_type_id"`
		StatusID       uint   `json:"status_id"`
		ImageURL       string 
		Signature      string
	}

	// Bind the incoming JSON to the struct
	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	startDate, err := time.Parse("2006-01-02", requestBody.StartDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid StartDate format"})
		return
	}

	endDate, err := time.Parse("2006-01-02", requestBody.EndDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid EndDate format"})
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
		StatusID:       1, // ตั้งค่าเป็น 0 ตามที่ต้องการ
		SecurityDeposit: securityDeposit,
		ImageURL:       requestBody.ImageURL,
		Signature:      requestBody.Signature,
	}

	if err := db.Create(&contract).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	member, err := getMemberDetails(db, requestBody.MemberID)
if err != nil {
    c.JSON(http.StatusNotFound, gin.H{"error": "Member not found"})
    return
}

employee, err := getEmployeeDetails(db, requestBody.EmployeeID)
if err != nil {
    c.JSON(http.StatusNotFound, gin.H{"error": "Employee not found"})
    return
}

room, err := getRoomDetails(db, requestBody.RoomID)
if err != nil {
    c.JSON(http.StatusNotFound, gin.H{"error": "Room not found"})
    return
}
	m := pdf.NewMaroto(consts.Portrait, consts.A4)
	m.AddUTF8Font("THSarabun", consts.Normal, "../backend/font/THSarabun.ttf")
	m.SetDefaultFontFamily("THSarabun")
	m.SetPageMargins(20, 15, 10)

// หัวข้อสัญญา
m.Row(15, func() {
    m.Col(12, func() {
        m.Text("สัญญาเช่าหอพักรายเดือน", props.Text{
            Size:  16,
            Align: consts.Center,
        })
    })
})

// สถานที่และวันที่
m.Row(10, func() {
    m.Col(12, func() {
        m.Text(fmt.Sprintf("ทำที่: Stayease Apartment"), props.Text{
            Size: 14,
			Align: consts.Right,
        })
    })
})
m.Row(10, func() {
    m.Col(12, func() {
        m.Text(fmt.Sprintf("วันที่: %s", contract.StartDate.Format("02 มกราคม 2006")), props.Text{
            Size: 14,
            Align: consts.Right,
        })
    })
})

// ข้อมูลผู้ให้เช่า
m.Row(13, func() {
    m.Col(12, func() {
        m.Text(fmt.Sprintf("สัญญาเช่าฉบับนี้ทำขึ้นระหว่าง %s %s ซึ่งต่อไปในสัญญานี้จะเรียกว่า “ผู้ให้เช่า” กับ %s %s ซึ่งต่อไปนี้ในสัญญานี้จะเรียกว่า “ผู้เช่า”", 
            employee.FirstName, employee.LastName,member.FirstName,
            member.LastName), props.Text{
            Size: 14,
        })
    })
})

// รายละเอียดสัญญา
clauses := []string{
    fmt.Sprintf("ข้อ 1.ผู้ให้เช่าตกลงให้เช่าและผู้เช่าตกลงเช่า %s มีกำหนดระยะเวลาการเช่า %d เดือน นับแต่วันทำสัญญาเช่าฉบับนี้เป็นต้นไป", room.RoomName,contractType.DurationMonths),
    fmt.Sprintf("ข้อ 2.ผู้เช่าตกลงที่จะชำระค่าเช่าให้แก่ผู้ให้เช่าเป็นรายเดือนในอัตราค่าเช่า %d บาท ต่อเดือน โดยชำระภายในวันที่ 2 ของทุกเดือน", contractType.MonthlyRent),
    fmt.Sprintf("ข้อ 3.เพื่อเป็นการประกันในการปฏิบัติตามสัญญาเช่า ผู้เช่าตกลงมอบเงินประกัน %d บาท ให้แก่ผู้ให้เช่า", securityDeposit),
    "ข้อ 4.ผู้เช่ารับว่าจะไม่ให้ผู้อื่นเช่าช่วงหรือโอนสิทธิตามสัญญาเช่าให้แก่บุคคลภายนอก เว้นแต่จะได้รับอนุญาตเป็นลายลักษณ์อักษรเสียก่อน",
    "ข้อ 5.ผู้เช่าต้องยินยอมให้ผู้ให้เช่าหรือตัวแทนของผู้ให้เช่าเข้าตรวจตราทรัพย์สินที่เช่าเป็นครั้งคราวในเวลาและระยะเวลาอันสมควร",
    "ข้อ 6.ทรัพย์สินที่เช่านั้นผู้เช่าจะทำการดัดแปลงหรือต่อเติมอย่างหนึ่งอย่างใดหาได้ไม่ เว้นแต่จะได้รับอนุญาตจากผู้ให้เช่าเป็นลายลักษณ์อักษร",
    "ข้อ 7.ผู้เช่าต้องสงวนทรัพย์สินที่เช่าเสมอกับที่วิญญูชนจะพึงสงวนทรัพย์สินตัวเอง และต้องทำการบำรุงรักษาทั้งทำการซ่อมแซมเล็กน้อยด้วย",
    "ข้อ 8.ผู้เช่าตกลงว่าในระหว่างอายุสัญญาเช่า ผู้เช่าจะทำประกันวินาศภัย โดยผู้เช่าจะเป็นผู้ชำระเบี้ยประกันภัย",
    "ข้อ 9.ผู้เช่าต้องรับผิดในบรรดาความเสียหายหรือบุบสลาย ๆ เพราะความผิดของผู้เช่า",
    "ข้อ 10.ผู้เช่ายอมชดใช้ดอกเบี้ยในอัตราร้อยละ 1.5 ต่อปี ของยอดเงินค่าเช่าที่ค้างชำระผู้ให้เช่า",
    "ข้อ 11.ค่าใช้จ่ายอื่นๆ ที่จำเป็นและสมควรเพื่อรักษาทรัพย์ที่เช่านั้นตามปกติและเพื่อซ่อมแซมเล็กน้อย ผู้เช่าเป็นผู้ชำระ",
    "ข้อ 12.เมื่อครบกำหนดการเช่าตามข้อ 1 แล้ว ผู้เช่าต้องส่งมอบทรัพย์ที่เช่าคืนให้แก่ผู้ให้เช่า",
    "ข้อ 13.ถ้าผู้เช่าประพฤติผิดสัญญาเช่า ผู้ให้เช่ามีสิทธิบอกเลิกสัญญาเช่าได้ทันที",
    "ข้อ 14.ในวันทำสัญญานี้ ผู้เช่าได้ตรวจตราทรัพย์สินที่เช่าแล้ว เห็นว่ามีสภาพปกติดีทุกประการ",
}

for _, clause := range clauses {
    m.Row(9, func() { // เปลี่ยนจาก 8 เป็น 15 เพื่อเพิ่มระยะห่าง
        m.Col(18, func() {
            m.Text(clause, props.Text{
                Size: 14, // ขนาดตัวอักษรคงเดิม
            })
        })
    })
}



// ลายเซ็น
m.Row(28, func() {
    m.Col(6, func() {
        m.Text("ลงชื่อ…………………………………….ผู้ให้เช่า", props.Text{
            Size: 14,
            Align: consts.Left,
        })
    })
    m.Col(6, func() {
        m.Text("ลงชื่อ…………………………………….ผู้เช่า", props.Text{
            Size: 14,
            Align: consts.Left,
        })
    })
})


// บันทึกไฟล์ PDF ลงใน server
pdfOutputFile := fmt.Sprintf("https://api.stay-ease.online/upload/contracts/contract_%d.pdf", contract.ID)
err = m.OutputFileAndClose(pdfOutputFile)
if err != nil {
    fmt.Println("PDF creation error:", err.Error())
    c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create PDF"})
    return
}

// URL ที่ถูกต้องสำหรับไฟล์ PDF
pdfURL := fmt.Sprintf("https://api.stay-ease.online/%s", pdfOutputFile)

// บันทึกข้อมูล PDF ลงในฐานข้อมูล
contractDocument := entity.ContractDocument{
    FileName:   fmt.Sprintf("contract_%d.pdf", contract.ID),
    UploadDate: time.Now(),
    FileURL:    pdfURL, // ใช้ URL เต็ม
    Signature:  "SampleSignature",
    ContractID: contract.ID,
}

if err := db.Create(&contractDocument).Error; err != nil {
    c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save contract document"})
    return
}

c.JSON(http.StatusCreated, gin.H{
    "message":     "Contract created successfully",
    "contract_id": contract.ID,
    "pdf_url":     pdfURL,
})

}


func UpdateContract(c *gin.Context) {
	var requestBody struct {
		StartDate      string
		EndDate        string
		MemberID       uint   `json:"member_id"`
		EmployeeID     uint   `json:"employee_id"`
		RoomID         uint   `json:"room_id"`
		ContractTypeID uint   `json:"contract_type_id"`
		StatusID       uint   `json:"status_id"` // ดึงค่าจาก request
		ImageURL       string 
		Signature      string `json:"signature"`
	}

	// Bind the incoming JSON to the struct
	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// แปลง StartDate และ EndDate เป็น time.Time จาก string
	startDate, err := time.Parse("2006-01-02", requestBody.StartDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid StartDate format"})
		return
	}

	endDate, err := time.Parse("2006-01-02", requestBody.EndDate)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid EndDate format"})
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

	// อย่าอัปเดต StatusID คงค่าปัจจุบันในฐานข้อมูล
	// อัปเดตค่าที่ต้องการ
	contract.StartDate = startDate
	contract.EndDate = endDate
	contract.MemberID = requestBody.MemberID
	contract.EmployeeID = requestBody.EmployeeID
	contract.RoomID = requestBody.RoomID
	contract.ContractTypeID = requestBody.ContractTypeID
	contract.SecurityDeposit = securityDeposit
	contract.ImageURL = requestBody.ImageURL
	contract.Signature = requestBody.Signature
	// ไม่อัปเดต contract.StatusID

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

func ChangeContractStatus(c *gin.Context) {
    ID := c.Param("id")

    // ตรวจสอบว่าระบุ ID หรือไม่
    if ID == "" || ID == "undefined" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Contract ID is required"})
        return
    }

    db := config.DB()
    var contract entity.Contract

    // ค้นหา Contract จาก ID
    if err := db.First(&contract, ID).Error; err != nil {
        if err == gorm.ErrRecordNotFound {
            c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบสัญญา"})
        } else {
            c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        }
        return
    }

    // รับข้อมูล StatusID จาก JSON Request
    var requestBody struct {
        StatusID uint `json:"status_id"`
    }
    if err := c.ShouldBindJSON(&requestBody); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    // อัปเดตสถานะ
    contract.StatusID = requestBody.StatusID
    if err := db.Save(&contract).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถอัปเดตสถานะได้"})
        return
    }

    c.JSON(http.StatusOK, gin.H{"message": "เปลี่ยนสถานะสำเร็จ"})
}

