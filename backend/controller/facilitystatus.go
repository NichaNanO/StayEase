package controller

import (
   "net/http"
   "github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func GetFacilityStatus(c *gin.Context) {
   var FacilityStatus []entity.FacilityStatus

   db := config.DB()
   db.Find(&FacilityStatus)
   c.JSON(http.StatusOK, &FacilityStatus)
}