package controller

import (
   "net/http"

   "github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func ListServiceType(c *gin.Context) {
	var serviceType []entity.ServiceType
	db := config.DB()
	db.Find(&serviceType)
	c.JSON(http.StatusOK, &serviceType)
}