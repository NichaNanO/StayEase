package controller

import (
	"net/http"

	"github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"

	"github.com/gin-gonic/gin"
)


func GetUsageByID(c *gin.Context) {
	db := config.DB()
	usageID := c.Param("id")
	var usage entity.Usage

	
	if err := db.Preload("Room").Preload("Fee").First(&usage, usageID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบการใช้งานที่ร้องขอ: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"data": usage})
}


func DeleteUsage(c *gin.Context) {
	db := config.DB()
	usageID := c.Param("id")

	
	if err := db.Delete(&entity.Usage{}, usageID).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถลบการใช้งานได้: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "ลบการใช้งานสำเร็จ"})
}


func GetUsages(c *gin.Context) {
	db := config.DB()
	var usages []entity.Usage

	
	if err := db.Find(&usages).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูลค่าใช้จ่ายได้: " + err.Error()})
		return
	}


	c.JSON(http.StatusOK, gin.H{"data": usages})
}

func GetUsagesByYearAndMonth(c *gin.Context) {
    db := config.DB()
    var usages []entity.Usage

    year := c.Query("Year")
    month := c.Query("Month")


    if year == "" || month == "" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "กรุณาระบุ Year และ Month"})
        return
    }

    if err := db.Where("year = ? AND month = ?", year, month).Find(&usages).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูลค่าใช้จ่ายได้: " + err.Error()})
        return
    }

    c.JSON(http.StatusOK, gin.H{"data": usages})
}



func UpdateUsage(c *gin.Context) {
	db := config.DB()
	usageID := c.Param("id")

	var usage entity.Usage

	
	if err := db.First(&usage, usageID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบการใช้ที่ต้องการแก้ไข"})
		return
	}

	var input struct {
		WaterUsed       int64 
		ElectricityUsed int64 
		Month           uint
		Year            uint  
		FeeID           uint  
	}

	
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ข้อมูลที่ส่งมาไม่ถูกต้อง: " + err.Error()})
		return
	}

	// คำนวณ TotalCost อีกครั้ง
	totalCost, err := CalculateTotalCost(input.WaterUsed, input.ElectricityUsed)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถคำนวณค่าใช้จ่ายได้: " + err.Error()})
		return
	}

	// อัปเดตข้อมูล
	updatedFields := map[string]interface{}{
		"WaterUsed":       input.WaterUsed,
		"ElectricityUsed": input.ElectricityUsed,
		"TotalCost":       totalCost,
		"Month":           input.Month,
		"Year":            input.Year,
		"FeeID":           input.FeeID,
	}

	if err := db.Model(&usage).Updates(updatedFields).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถแก้ไขการใช้งานได้: " + err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "แก้ไขการใช้สำเร็จ", "data": usage})
}


func CreateUsage(c *gin.Context) {
    db := config.DB()
	
	
    var input struct 
	{
        RoomID     uint    
		WaterUsed   int64  
		ElectricityUsed   int64   
		TotalCost  float64 
		Month      uint   
		Year      uint    
		FeeID      uint    
    }




    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ข้อมูลที่ส่งมาไม่ถูกต้อง: " + err.Error()})
        return
    }

	totalCost, err := CalculateTotalCost(input.WaterUsed, input.ElectricityUsed)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถคำนวณค่าใช้จ่ายได้: " + err.Error()})
		return
	}

   

   
    usage := entity.Usage{
		RoomID:          input.RoomID,
		WaterUsed:       input.WaterUsed,
		ElectricityUsed: input.ElectricityUsed,
		TotalCost:       totalCost,
		Month:           input.Month,
		Year:            input.Year,
	}
    if err := db.Create(&usage).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถบันทึกข้อมูลได้"})
        return
    }

    c.JSON(http.StatusCreated, gin.H{"message": "สร้างการใช้สำเร็จ", "data": usage})
}

func CalculateTotalCost(waterUsed int64, electricityUsed int64) (float64, error) {
	db := config.DB()

	var waterFee entity.Fee
	var electricityFee entity.Fee

	// ดึงข้อมูล FeeRate จากตาราง Fee
	if err := db.Where("fee_type = ?", "Water").First(&waterFee).Error; err != nil {
		return 0, err
	}

	if err := db.Where("fee_type = ?", "Electricity").First(&electricityFee).Error; err != nil {
		return 0, err
	}

	// คำนวณ TotalCost
	totalCost := (float64(waterUsed) * waterFee.FeeRate) + (float64(electricityUsed) * electricityFee.FeeRate)
	return totalCost, nil
}
