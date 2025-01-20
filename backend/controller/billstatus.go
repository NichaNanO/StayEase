package controller

import (
   "net/http"
   "github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	

   "github.com/gin-gonic/gin"
)

func GetBillStatus(c *gin.Context) {
   var billstatus []entity.BillStatus

   db := config.DB()
   db.Find(&billstatus)
   c.JSON(http.StatusOK, &billstatus)
}