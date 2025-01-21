package controller

import (
   "net/http"
   "github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func GetPositions(c *gin.Context) {
   var positions []entity.Position
   
   db := config.DB()
   db.Find(&positions)
   c.JSON(http.StatusOK, &positions)
}

func GetPositionEmployee(c *gin.Context) {
   var positions []entity.Position
   
   db := config.DB()
   db.Where("id != ?", 6).Find(&positions)
   c.JSON(http.StatusOK, &positions)
}