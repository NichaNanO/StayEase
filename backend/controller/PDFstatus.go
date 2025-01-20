package controller

import (
	"net/http"
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	

	"github.com/gin-gonic/gin"
)

// GetRooms retrieves all rooms from the database.
func GetPDFstatus(c *gin.Context) {
	db := config.DB()
	var pdfstatus []entity.PDFStatus

	// Fetch all fees from the database
	if err := db.Find(&pdfstatus).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงสถานะได้: " + err.Error()})
		return
	}

	// ส่งข้อมูลกลับไป
	c.JSON(http.StatusOK, gin.H{"data": pdfstatus})
}