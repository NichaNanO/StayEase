package controller

import (
   "net/http"
    "github.com/sut67/team02/config"
    "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func ListgetItemStatus(c *gin.Context) {
	var itemStatus []entity.GetItemStatus
	db := config.DB()
	db.Find(&itemStatus)
	c.JSON(http.StatusOK, &itemStatus)
}