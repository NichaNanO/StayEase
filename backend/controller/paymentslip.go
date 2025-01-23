package controller

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv" // ต้อง import สำหรับการแปลงค่า
	"time"

	"github.com/sut67/team02/config"
    "github.com/sut67/team02/entity"
	"github.com/gin-gonic/gin"
)

func UploadPaymentSlip(c *gin.Context) {
	// รับค่า payment_id จาก form
	paymentID := c.DefaultPostForm("payment_id", "")
	if paymentID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Payment ID is required"})
		return
	}

	// แปลง paymentID จาก string เป็น uint
	paymentIDUint, err := strconv.ParseUint(paymentID, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid Payment ID"})
		return
	}

	// รับไฟล์จาก request
	file, fileHeader, err := c.Request.FormFile("file")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "No file uploaded"})
		return
	}
	defer file.Close()

	// ตรวจสอบประเภทไฟล์
	allowedTypes := map[string]bool{"image/jpeg": true, "image/png": true}
	if !allowedTypes[fileHeader.Header.Get("Content-Type")] {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Unsupported file type"})
		return
	}

	// สร้างชื่อไฟล์ใหม่
	fileName := fmt.Sprintf("%d_%s", time.Now().Unix(), fileHeader.Filename)

	// บันทึกไฟล์ลงโฟลเดอร์
	savePath := fmt.Sprintf("./uploads/%s", fileName)
	out, err := os.Create(savePath)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save file"})
		return
	}
	defer out.Close()

	_, err = io.Copy(out, file)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save file"})
		return
	}

	// เชื่อมต่อกับฐานข้อมูล
	db := config.DB()

	// ค้นหา Payment โดยใช้ Payment ID
	var payment entity.Payment
	if err := db.Where("id = ?", paymentIDUint).First(&payment).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Payment not found"})
		return
	}

	// สร้าง PaymentSlip ใหม่
	paymentSlip := entity.PaymentSlip{
		SlipFile:   fileName,
		UploadDate: time.Now(),
		PaymentID:  uint(paymentIDUint),
	}

	// บันทึกข้อมูล PaymentSlip ลงฐานข้อมูล
	if err := db.Create(&paymentSlip).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save payment slip"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Payment slip uploaded successfully", "data": paymentSlip})
}

// GET /billing/status/:billingID
func GetBillingStatus(c *gin.Context) {
	// รับ billingID จาก URL parameter
	billingID := c.Param("id")

	// เชื่อมต่อกับฐานข้อมูล
	db := config.DB()

	// ค้นหาบิลจาก billingID
	var billing entity.Billing
	if err := db.Where("id = ?", billingID).First(&billing).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Billing not found"})
		return
	}

	// ดึงสถานะของบิล
	var billStatus entity.BillStatus
	if err := db.Where("id = ?", billing.BillStatusID).First(&billStatus).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Bill status not found"})
		return
	}

	// ส่งข้อมูลการตอบกลับ
	c.JSON(http.StatusOK, gin.H{
		"billingID": billing.ID,
		"billStatus": billStatus.Status,
	})
}
