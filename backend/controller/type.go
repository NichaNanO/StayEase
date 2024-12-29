package controller

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
)

// Get all types
func GetAllTypes(c *gin.Context) {
	var types []entity.Type
	db := config.DB()
	result := db.Find(&types)

	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, types)
}

// Get a specific type by ID
func GetTypeByID(c *gin.Context) {
	id := c.Param("id")
	var typeEntity entity.Type
	db := config.DB()

	result := db.First(&typeEntity, id)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": result.Error.Error()})
		return
	}

	c.JSON(http.StatusOK, typeEntity)
}
