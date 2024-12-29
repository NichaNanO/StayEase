package controller

import (
   "net/http"
   "github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
   "github.com/gin-gonic/gin"
)

func GetPetAllows(c *gin.Context) {
   var petAllow []entity.PetAllow

   db := config.DB()
   db.Find(&petAllow)
   c.JSON(http.StatusOK, &petAllow)
}