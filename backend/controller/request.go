package controller

import (
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
)

// Get all requests (Active)
func GetAllRequests(c *gin.Context) {
	var requests []entity.Request
	db := config.DB()

	// ดึงข้อมูลที่ยังไม่ถูกลบ
	result := db.Preload("Type").Preload("Status").Preload("Employee").Where("deleted_at IS NULL").Find(&requests)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, requests)
}

// Get all requests (Deleted)
func GetAllDeletedRequests(c *gin.Context) {
	var requests []entity.Request
	db := config.DB()

	// ดึงข้อมูลที่ถูกลบแล้ว (soft deleted)
	result := db.Unscoped().Preload("Type").Preload("Status").Preload("Employee").Where("deleted_at IS NOT NULL").Find(&requests)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, requests)
}

// Get a specific request by ID (Active)
func GetRequestByID(c *gin.Context) {
	id := c.Param("id")
	var request entity.Request
	db := config.DB()

	// ดึงข้อมูลที่ยังไม่ถูกลบ
	result := db.Preload("Type").Preload("Status").Preload("Employee").Where("deleted_at IS NULL").First(&request, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Request not found"})
		return
	}

	c.JSON(http.StatusOK, request)
}

// Get a specific request by ID (Deleted)
func GetDeletedRequestByID(c *gin.Context) {
	id := c.Param("id")
	var request entity.Request
	db := config.DB()

	// ดึงข้อมูลที่ถูกลบแล้ว
	result := db.Unscoped().Preload("Type").Preload("Status").Preload("Employee").Where("deleted_at IS NOT NULL").First(&request, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Request not found"})
		return
	}

	c.JSON(http.StatusOK, request)
}

// Create a new request
func CreateRequest(c *gin.Context) {
	var request entity.Request

	if err := c.ShouldBindJSON(&request); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	db := config.DB()
	result := db.Create(&request)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusCreated, request)
}

// Update an existing request
func UpdateRequest(c *gin.Context) {
	id := c.Param("id")
	var request entity.Request
	db := config.DB()

	// Find request
	result := db.First(&request, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Request not found"})
		return
	}

	// Bind the input JSON
	if err := c.ShouldBindJSON(&request); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// Save updated request
	result = db.Save(&request)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, request)
}

// Soft delete a request
func DeleteRequest(c *gin.Context) {
	id := c.Param("id")
	db := config.DB()

	// ทำการ soft delete
	result := db.Model(&entity.Request{}).Where("id = ?", id).Update("deleted_at", time.Now())
	if result.Error != nil || result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Request not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Request soft deleted"})
}
