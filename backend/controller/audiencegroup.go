package controller

import (
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	"net/http"

	"github.com/gin-gonic/gin"
)

// Get all Audiencegroups
func GetAllAudienceGroups(c *gin.Context) {
	var audiencegroups []entity.Audiencegroup
	db := config.DB()

	// ดึงข้อมูล Audiencegroup ทั้งหมด
	result := db.Find(&audiencegroups)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": audiencegroups})
}

// Get a specific Audiencegroup by ID
func GetAudienceGroupByID(c *gin.Context) {
	id := c.Param("id")
	var audiencegroup entity.Audiencegroup
	db := config.DB()

	// ดึงข้อมูล Audiencegroup ตาม ID
	result := db.First(&audiencegroup, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Audiencegroup not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": audiencegroup})
}

// Create a new Audiencegroup
func CreateAudienceGroup(c *gin.Context) {
	var audiencegroup entity.Audiencegroup

	// รับข้อมูล JSON จาก request body
	if err := c.ShouldBindJSON(&audiencegroup); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// บันทึกข้อมูล Audiencegroup ใหม่ลงในฐานข้อมูล
	db := config.DB()
	result := db.Create(&audiencegroup)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"status": "success", "data": audiencegroup})
}

// Update an existing Audiencegroup
func UpdateAudienceGroup(c *gin.Context) {
	id := c.Param("id")
	var audiencegroup entity.Audiencegroup
	db := config.DB()

	// ค้นหา Audiencegroup ตาม ID
	result := db.First(&audiencegroup, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Audiencegroup not found"})
		return
	}

	// รับข้อมูล JSON ที่ต้องการอัปเดต
	if err := c.ShouldBindJSON(&audiencegroup); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// บันทึกข้อมูลที่อัปเดตลงฐานข้อมูล
	result = db.Save(&audiencegroup)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": audiencegroup})
}

// Delete an Audiencegroup
func DeleteAudienceGroup(c *gin.Context) {
	id := c.Param("id")
	db := config.DB()

	// ลบ Audiencegroup โดย ID
	result := db.Delete(&entity.Audiencegroup{}, id)
	if result.Error != nil || result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Audiencegroup not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "message": "Audiencegroup deleted"})
}
