package controller

import (
	"net/http"
	"github.com/sut67/team02/config"
    "github.com/sut67/team02/entity"
	"github.com/gin-gonic/gin"
	"time"
)


func GetFees(c *gin.Context) {
	db := config.DB()
	var fees []entity.Fee

	if err := db.Find(&fees).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูลค่าใช้จ่ายได้: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": fees})
}



func CreateFee(c *gin.Context) {
    db := config.DB()
    var input struct {
        FeeType       string    
        FeeRate       float64       
        EffectiveDate time.Time 
    }

    // ตรวจสอบการ bind ข้อมูล JSON
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ข้อมูลที่ส่งมาไม่ถูกต้อง: " + err.Error()})
        return
    }

    // ตรวจสอบ validation
    if input.FeeType == "" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ประเภทค่าบริการไม่สามารถเป็นค่าว่างได้"})
        return
    }
    if input.FeeRate <= 0 {
        c.JSON(http.StatusBadRequest, gin.H{"error": "อัตราค่าบริการต้องมากกว่าศูนย์"})
        return
    }
    if input.EffectiveDate.IsZero() {
        input.EffectiveDate = time.Now()
    }

 
    fee := entity.Fee{
        FeeType:       input.FeeType,
        FeeRate:       input.FeeRate,
        EffectiveDate: input.EffectiveDate,
    }
    if err := db.Create(&fee).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถบันทึกข้อมูลได้"})
        return
    }

	if fee.FeeRate <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "อัตราค่าบริการต้องมากกว่าศูนย์และเป็นตัวเลข"})
		return
	}
	

    c.JSON(http.StatusCreated, gin.H{"message": "สร้างค่าธรรมเนียมสำเร็จ", "data": fee})
}




func GetFeeByID(c *gin.Context) {
	db := config.DB()
	feeID := c.Param("id")
	var fee entity.Fee

	
	if err := db.First(&fee, feeID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบค่าธรรมเนียมที่ร้องขอ: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": fee})
}


func UpdateFee(c *gin.Context) {
    db := config.DB()
    feeID := c.Param("id")
    var fee entity.Fee

    // ค้นหาข้อมูลเดิม
    if err := db.First(&fee, feeID).Error; err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบค่าธรรมเนียมที่ต้องการแก้ไข"})
        return
    }

    var input struct {
        FeeType       string
        FeeRate       float64       
        EffectiveDate time.Time 
    }

    
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ข้อมูลที่ส่งมาไม่ถูกต้อง: " + err.Error()})
        return
    }

    
    if input.FeeType == "" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ประเภทค่าบริการไม่สามารถเป็นค่าว่างได้"})
        return
    }
    if input.FeeRate <= 0 {
        c.JSON(http.StatusBadRequest, gin.H{"error": "อัตราค่าบริการต้องมากกว่าศูนย์"})
        return
    }

   
    updatedFields := map[string]interface{}{
        "FeeType":       input.FeeType,
        "FeeRate":       input.FeeRate,
        "EffectiveDate": input.EffectiveDate,
    }

    if err := db.Model(&fee).Updates(updatedFields).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถแก้ไขค่าธรรมเนียมได้"})
        return
    }

	if fee.FeeRate <= 0 {
    c.JSON(http.StatusBadRequest, gin.H{"error": "อัตราค่าบริการต้องมากกว่าศูนย์และเป็นตัวเลข"})
    return
}


    c.JSON(http.StatusOK, gin.H{"message": "แก้ไขค่าธรรมเนียมสำเร็จ", "data": fee})
}


func DeleteFee(c *gin.Context) {
	
	db := config.DB()
	id := c.Param("id")


	var fee entity.Fee
	if err := db.First(&fee, id).Error; err != nil {
		
		c.JSON(http.StatusNotFound, gin.H{"error": "ค่าบริการไม่พบ"})
		return
	}

	
	if err := db.Delete(&fee).Error; err != nil {
		
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถลบค่าบริการได้"})
		return
	}

	
	c.JSON(http.StatusOK, gin.H{"message": "ลบค่าบริการเรียบร้อย"})
}