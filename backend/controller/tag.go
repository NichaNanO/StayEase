package controller

import (
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	"net/http"

	"github.com/gin-gonic/gin"
)

// Get all Tags
func GetAllTags(c *gin.Context) {
	var tags []entity.Tag
	db := config.DB()

	// ดึงข้อมูล Tag ทั้งหมด
	result := db.Find(&tags)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": tags})
}

// Get a specific Tag by ID
func GetTagByID(c *gin.Context) {
	id := c.Param("id")
	var tag entity.Tag
	db := config.DB()

	// ดึงข้อมูล Tag ตาม ID
	result := db.First(&tag, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tag not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": tag})
}

// Create a new Tag
func CreateTag(c *gin.Context) {
	var tag entity.Tag

	// รับข้อมูล JSON จาก request body
	if err := c.ShouldBindJSON(&tag); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// บันทึกข้อมูล Tag ใหม่ลงในฐานข้อมูล
	db := config.DB()
	result := db.Create(&tag)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"status": "success", "data": tag})
}

// Update an existing Tag
func UpdateTag(c *gin.Context) {
	id := c.Param("id")
	var tag entity.Tag
	db := config.DB()

	// ค้นหา Tag ตาม ID
	result := db.First(&tag, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tag not found"})
		return
	}

	// รับข้อมูล JSON ที่ต้องการอัปเดต
	if err := c.ShouldBindJSON(&tag); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// บันทึกข้อมูลที่อัปเดตลงฐานข้อมูล
	result = db.Save(&tag)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": tag})
}

// Delete a Tag
func DeleteTag(c *gin.Context) {
	id := c.Param("id")
	db := config.DB()

	// ลบ Tag โดย ID
	result := db.Delete(&entity.Tag{}, id)
	if result.Error != nil || result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tag not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "message": "Tag deleted"})
}
