package controller

import (
   "net/http"

   "github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func ListTaskStatus(c *gin.Context) {
	var taskStatus []entity.TaskStatus
	db := config.DB()
	db.Find(&taskStatus)
	c.JSON(http.StatusOK, &taskStatus)
}