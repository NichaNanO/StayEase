package controller

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"

	//"io"
	//"time"
	"github.com/gin-gonic/gin"
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	"gorm.io/gorm"
)

func CreatePayment(c *gin.Context) {
	db := config.DB()

	// Extract form data
	billingID, err := strconv.Atoi(c.PostForm("bill_id"))
	if err != nil || billingID <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "bill_id ไม่ถูกต้องหรือไม่ได้ส่งมา"})
		return
	}

	memberID, err := strconv.Atoi(c.PostForm("member_id"))
	if err != nil || memberID <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "member_id ไม่ถูกต้องหรือไม่ได้ส่งมา"})
		return
	}

	amountPaid, err := strconv.ParseFloat(c.PostForm("amount"), 64)
	if err != nil || amountPaid <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "amount ไม่ถูกต้องหรือไม่ได้ส่งมา"})
		return
	}

	// Receive file
	file, err := c.FormFile("payment_slip")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "กรุณาอัปโหลดสลิป"})
		return
	}

	// Validate file size
	if file.Size > 5*1024*1024 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ขนาดไฟล์ใหญ่เกินไป"})
		return
	}

	// Check file type
	ext := filepath.Ext(file.Filename)
	allowedExts := []string{".jpg", ".jpeg", ".png"}
	validExt := false
	for _, allowedExt := range allowedExts {
		if strings.EqualFold(ext, allowedExt) {
			validExt = true
			break
		}
	}
	if !validExt {
		c.JSON(http.StatusBadRequest, gin.H{"error": "รูปแบบไฟล์ไม่ถูกต้อง"})
		return
	}

	// Generate unique filename
	filename := fmt.Sprintf("%d_%s", time.Now().UnixNano(), file.Filename)
	filePath := filepath.Join("slip/payment_slips", filename)

	// Ensure upload directory exists
	if err := os.MkdirAll(filepath.Dir(filePath), os.ModePerm); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถสร้างโฟลเดอร์อัปโหลดได้"})
		return
	}

	// Save file
	if err := c.SaveUploadedFile(file, filePath); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถบันทึกไฟล์ได้"})
		return
	}

	// Validate billing
	var billing entity.Billing
	if err := db.First(&billing, billingID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบบิลที่ต้องการ (bill_id ไม่ถูกต้อง)"})
		return
	}

	// Validate member
	if billing.MemberID != uint(memberID) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Member ID ไม่ตรงกับบิล"})
		return
	}

	// Create payment
	payment := entity.Payment{
		BillingID:   uint(billingID),
		MemberID:    uint(memberID),
		AmountPaid:  amountPaid,
		PaymentDate: time.Now(),
		Slip:        filePath,
	}

	// Update billing status
	billing.BillStatusID = 1 // Update to "Paid" status
	if err := db.Save(&billing).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "เกิดข้อผิดพลาดในการอัปเดตสถานะบิล"})
		return
	}

	// Save payment record
	if err := db.Create(&payment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "เกิดข้อผิดพลาดในการบันทึกข้อมูล"})
		return
	}

	// Return success response
	c.JSON(http.StatusCreated, gin.H{
		"message":    "สร้างการชำระเงินสำเร็จ",
		"data":       payment,
		"file_url":   filePath,
		"payment_id": payment.ID,
	})
}



// PATCH /payments/slip/:billingID
func UpdatePaymentSlipByBillingID(c *gin.Context) {
	BillingID := c.Param("id")

	// ค้นหาบิลที่ต้องการอัปเดต
	var billing entity.Billing
	db := config.DB()
	if err := db.Where("id = ?", BillingID).First(&billing).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Billing not found"})
		return
	}

	// รับไฟล์ slip จาก request
	file, _, err := c.Request.FormFile("Slip")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "No slip file provided"})
		return
	}
	defer file.Close()

	// อ่านข้อมูล slip เป็น byte
	// slipData, err := io.ReadAll(file)
	// if err != nil {
	// 	c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to read slip data"})
	// 	return
	// }

	// อัปเดตข้อมูล slip และสถานะบิลเป็น "รอตรวจสอบ"
	// billing.Slip = slipData
	// billing.BillStatusID = 2 // สมมติว่า 2 คือสถานะ "รอตรวจสอบ"
	// if err := db.Save(&billing).Error; err != nil {
	// 	c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update billing"})
	// 	return
	// }

	c.JSON(http.StatusOK, gin.H{"message": "Slip uploaded and billing status updated successfully"})
}

// PATCH /payments/status/:billingID
// คำสั่งที่ใช้ใน Controller (Backend)
func UpdatePaymentStatus(c *gin.Context) {
	billingID := c.Param("id")
	if billingID == "" || billingID == "undefined" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Billing ID is required"})
		return
	}

	// ค้นหาการชำระเงินและบิลที่เกี่ยวข้อง
	var payment entity.Payment
	db := config.DB()
	if err := db.Preload("Billing").Where("billing_id = ?", billingID).First(&payment).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Payment not found"})
		return
	}

	// รับข้อมูลจาก Body
	var updateData struct {
		BillStatusID uint `json:"billStatusID"`
		EmployeeID   uint `json:"employeeID"`
	}
	if err := c.ShouldBindJSON(&updateData); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid payload"})
		return
	}

	// อัปเดต Billing และ Payment
	payment.Billing.BillStatusID = updateData.BillStatusID
	payment.EmployeeID = updateData.EmployeeID

	err := db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Save(&payment.Billing).Error; err != nil {
			return err
		}
		if err := tx.Save(&payment).Error; err != nil {
			return err
		}
		return nil
	})

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update payment and billing records"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Billing status updated successfully"})
}


  

// GET /payments
func GetAllPayments(c *gin.Context) {
	db := config.DB()

	// ดึงข้อมูลการชำระเงินและข้อมูลบิลที่เกี่ยวข้อง
	var payment []entity.Payment
	if err := db.Preload("Billing").Find(&payment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to retrieve payments"})
		return
	}

	// เพิ่มข้อมูลสถานะของบิลใน response
	type PaymentResponse struct {
		ID          uint      `json:"id"`
		PaymentDate time.Time `json:"paymentDate"`
		AmountPaid  float64   `json:"amountPaid"`
		Note        string    `json:"note"`
		Slip        string    `json:"slip"`
		Status      string    `json:"status"` // ใช้สถานะของบิลเป็น string
		BillingID	uint		`json:"billingID"`
		
	}

	var paymentResponses []PaymentResponse
	for _, payment := range payment {
		paymentResponses = append(paymentResponses, PaymentResponse{
			ID:          payment.ID,
			PaymentDate: payment.PaymentDate,
			AmountPaid:  payment.AmountPaid,
			Slip:        payment.Slip,
			Status:      strconv.Itoa(int(payment.Billing.BillStatusID)), // แปลง uint เป็น string
			BillingID:   payment.Billing.ID, // ให้ส่ง BillingID ด้วย
		})
	}

	c.JSON(http.StatusOK, gin.H{"data": paymentResponses})
}



func GetBillByID(c *gin.Context) {
	BillingID := c.Param("id")
if BillingID == "" {
    c.JSON(http.StatusBadRequest, gin.H{"error": "Bill ID is required"})
    return
}


	var billing entity.Billing
	db := config.DB()

	// ค้นหาบิลด้วย ID ที่ให้มา
	if err := db.Where("id = ?", BillingID).Preload("Member").First(&billing).Error; err != nil {
		fmt.Println("Error fetching billing:", err)
		c.JSON(http.StatusNotFound, gin.H{"error": "Billing not found"})
		return
	}
	
	// สร้าง response object
	type BillingResponse struct {
		ID          uint    `json:"id"`
		MemberID    uint    `json:"memberID"`
		Total       float64 `json:"total"`
		BillStatusID uint   `json:"billStatusID"`
	}

	response := BillingResponse{
		ID:          billing.ID,
		MemberID:    billing.MemberID,
		Total:       billing.Total,
		BillStatusID: billing.BillStatusID,
	}

	c.JSON(http.StatusOK, gin.H{"data": response})
}
