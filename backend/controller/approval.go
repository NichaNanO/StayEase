package controller

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
)

// Get all approvals
func GetAllApprovals(c *gin.Context) {
	var approvals []entity.Approval
	db := config.DB()
	result := db.Preload("Request").Find(&approvals)

	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, approvals)
}

// Get a specific approval by ID
func GetApprovalByID(c *gin.Context) {
	id := c.Param("id")
	var approval entity.Approval
	db := config.DB()

	result := db.Preload("Request").First(&approval, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, approval)
}

// Create a new approval
func CreateApproval(c *gin.Context) {
	var approval entity.Approval

	if err := c.ShouldBindJSON(&approval); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	db := config.DB()
	result := db.Create(&approval)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusCreated, approval)
}

// Update an existing approval
func UpdateApproval(c *gin.Context) {
	id := c.Param("id")
	var approval entity.Approval
	db := config.DB()

	// Find approval
	result := db.First(&approval, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Approval not found"})
		return
	}

	// Bind the input JSON
	if err := c.ShouldBindJSON(&approval); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	// Save updated approval
	result = db.Save(&approval)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, approval)
}

// Delete an approval
func DeleteApproval(c *gin.Context) {
	id := c.Param("id")
	db := config.DB()

	result := db.Delete(&entity.Approval{}, id)
	if result.Error != nil || result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Approval not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Approval deleted"})
}
