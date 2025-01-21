package controller

import (
   "net/http"
   "github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func GetFacilityTypes(c *gin.Context) {
   var FacilityType []entity.FacilityType

   db := config.DB()
   db.Find(&FacilityType)
   c.JSON(http.StatusOK, &FacilityType)
}