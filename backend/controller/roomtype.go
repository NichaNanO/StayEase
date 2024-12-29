package controller

import (
   "net/http"
   "github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func GetRoomTypes(c *gin.Context) {
   var roomType []entity.RoomType

   db := config.DB()
   db.Find(&roomType)
   c.JSON(http.StatusOK, &roomType)
}