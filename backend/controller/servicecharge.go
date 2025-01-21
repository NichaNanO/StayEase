package controller

import (
	"net/http"

	"github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"

	"github.com/gin-gonic/gin"
)

func GetServiceCharge(c *gin.Context) {
	db := config.DB()
	var serviceCharge []entity.ServiceCharge

	if err := db.Find(&serviceCharge).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูลค่าใช้จ่ายเพิ่มเติมได้: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": serviceCharge})
}

func GetServiceChargeByYearAndMonth(c *gin.Context) {
    db := config.DB()
    var service []entity.ServiceCharge

    year := c.Query("Year")
    month := c.Query("Month")


    if year == "" || month == "" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "กรุณาระบุ Year และ Month"})
        return
    }

    if err := db.Where("year = ? AND month = ?", year, month).Find(&service).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูลค่าใช้จ่ายได้: " + err.Error()})
        return
    }

    c.JSON(http.StatusOK, gin.H{"data": service})
}


func UpdateServiceCharge(c *gin.Context) {
    var service entity.ServiceCharge
	servicechargeID := c.Param("id")

	db := config.DB()
	result := db.First(&service, servicechargeID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบค่าใช้จ่ายเพิ่มเติม"})
		return
	}

	if err := c.ShouldBindJSON(&service); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}

	result = db.Save(&service)
	if result.Error != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "แก้ไขข้อมูลค่าใช้จ่ายเพิ่มเติมไม่สำเร็จ"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "แก้ไขข้อมูลค่าใช้จ่ายเพิ่มเติมสำเร็จ"})
}


func CreateServiceCharge(c *gin.Context) {
	db := config.DB()

	var input struct {
		RoomID      uint
		ServiceType string
		Amount      float64
		Month       uint
		Year        uint
		Note 		string
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ข้อมูลที่ส่งมาไม่ถูกต้อง: " + err.Error()})
		return
	}

	servicecharge := entity.ServiceCharge{
		RoomID:      input.RoomID,
		ServiceType: input.ServiceType,
		Amount:      input.Amount,
		Month:       input.Month,
		Year:        input.Year,
		Note: 		 input.Note,
	}

	if err := db.Create(&servicecharge).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถบันทึกข้อมูลได้"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "สร้างการใช้สำเร็จ", "data": servicecharge})
}
