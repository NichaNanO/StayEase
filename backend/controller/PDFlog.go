package controller

import (
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

func SavePDFLog(c *gin.Context) {
	db := config.DB()

	var logRequest struct {
		BillingID    uint
		PDFStatusID  uint
		ErrorMessage string
		MemberID     uint
	}

	if err := c.ShouldBindJSON(&logRequest); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ข้อมูลไม่ถูกต้อง: " + err.Error()})
		return
	}

	pdfLog := entity.PDFLog{
		BillingID:    logRequest.BillingID,
		PDFStatusID:  logRequest.PDFStatusID,
		ErrorMessage: logRequest.ErrorMessage,
		MemberID:     logRequest.MemberID,
		CreatedAt:    time.Now(),
	}

	if err := db.Create(&pdfLog).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถบันทึก log ได้: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "บันทึก log สำเร็จ", "data": pdfLog})
}

func GetPDFLogs(c *gin.Context) {
	db := config.DB()
	var logs []entity.PDFLog

	if err := db.Preload("Billing").Preload("Member").Preload("PDFStatus").Find(&logs).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูล log ได้: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": logs})
}

func GetPDFLogByID(c *gin.Context) {
	id := c.Param("id")
	db := config.DB()
	var log entity.PDFLog

	if err := db.Preload("Billing").Preload("Member").Preload("PDFStatus").First(&log, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบ log: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": log})
}
