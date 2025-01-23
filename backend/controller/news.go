package controller

import (
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	"net/http"

	"github.com/gin-gonic/gin"
)

// Get all News
func GetAllNews(c *gin.Context) {
	var news []entity.News
	db := config.DB()
	result := db.Preload("Tag").Preload("AudienceGroup").Preload("Employee").Find(&news)

	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": news})
}

// Get a specific News by ID
func GetNewsByID(c *gin.Context) {
	id := c.Param("id")
	var news entity.News
	db := config.DB()

	result := db.Preload("Tag").Preload("AudienceGroup").Preload("Employee").First(&news, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "News not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": news})
}

// Create a new News
func CreateNews(c *gin.Context) {
	var news entity.News

	// Bind JSON input
	if err := c.ShouldBindJSON(&news); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// Save to database
	db := config.DB()
	result := db.Create(&news)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"status": "success", "data": news})
}

// Update an existing News
func UpdateNews(c *gin.Context) {
	id := c.Param("id")
	var news entity.News
	db := config.DB()

	// Find News
	result := db.First(&news, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "News not found"})
		return
	}

	// Bind the input JSON
	if err := c.ShouldBindJSON(&news); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// Save updated News
	result = db.Save(&news)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "data": news})
}

// Delete a News
func DeleteNews(c *gin.Context) {
	id := c.Param("id")
	db := config.DB()

	result := db.Delete(&entity.News{}, id)
	if result.Error != nil || result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "News not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "success", "message": "News deleted"})
}
