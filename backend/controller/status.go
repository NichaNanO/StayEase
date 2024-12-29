package controller

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
)

// Get all statuses
func GetAllStatuses(c *gin.Context) {
	var statuses []entity.Status
	db := config.DB()
	result := db.Find(&statuses)

	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, statuses)
}

// Get a specific status by ID
func GetStatusByID(c *gin.Context) {
	id := c.Param("id")
	var status entity.Status
	db := config.DB()

	result := db.First(&status, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, status)
}
