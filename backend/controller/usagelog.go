package controller

import (
	"net/http"
 	"github.com/sut67/team02/config"
    "github.com/sut67/team02/entity"
	"github.com/gin-gonic/gin"
)



func GetUsageLog(c *gin.Context) {
	db := config.DB()
	var usagesLog []entity.UsageLog

	
	if err := db.Find(&usagesLog).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูลค่าใช้จ่ายได้: " + err.Error()})
		return
	}

	
	c.JSON(http.StatusOK, gin.H{"data": usagesLog})
}

func UpdateUsageLog(c *gin.Context) {
	db := config.DB()
	var usageLog entity.UsageLog
	
	id := c.Param("RoomID")

	
	if err := db.First(&usageLog, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "UsageLog not found"})
		return
	}


	if err := c.ShouldBindJSON(&usageLog); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	
	if err := db.Save(&usageLog).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update usage log"})
		return
	}

	
	c.JSON(http.StatusOK, gin.H{"message": "UsageLog updated successfully"})
}


