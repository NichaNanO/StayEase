package controller

import (
   "net/http"
    "github.com/sut67/team02/config"
    "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func ListIdentifyStatus(c *gin.Context) {
	var identify []entity.IdentifyStatus
	db := config.DB()
	db.Find(&identify)
	c.JSON(http.StatusOK, &identify)
}