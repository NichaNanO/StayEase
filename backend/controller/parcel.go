package controller

import (
	"net/http"
	"time"

    "github.com/sut67/team02/config"
    "github.com/sut67/team02/entity"
	"github.com/gin-gonic/gin"
	//"golang.org/x/crypto/bcrypt"
	//"gorm.io/gorm"
)

func GetParcels(c *gin.Context) {
	var parcels []entity.Parcel
 
	db := config.DB()
	// results := db.Preload("IdentifyStatus").Preload("GetItemStatus").Preload("Employee").
	// 	Preload("Member", func(db *gorm.DB) *gorm.DB {
	// 		return db.Where("member_id IS NOT NULL") // เงื่อนไข preload ข้อมูล Member เฉพาะกรณีที่ MemberID ไม่เป็น NULL หรือ 0
	// 	}).Find(&parcels)

	results := db.Preload("IdentifyStatus").Preload("GetItemStatus").Preload("Employee").Preload("Member").Find(&parcels)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, parcels)
 }

func GetParcelByID(c *gin.Context) {
    ID := c.Param("id")
	var parcel entity.Parcel

	db := config.DB()
	results := db.Preload("IdentifyStatus").Preload("GetItemStatus").Preload("Employee").Preload("Member").First(&parcel, ID)
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if parcel.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, parcel)
}

func CreateParcel(c *gin.Context) {
	var parcel entity.Parcel

	// bind เข้าตัวแปร employee
	if err := c.ShouldBindJSON(&parcel); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB()

	if parcel.MemberPickupDate == nil {
		// ถ้าไม่ได้กรอกให้เป็น NULL
		parcel.MemberPickupDate = nil
	}


	// var identifyStatus entity.IdentifyStatus
	// if err := db.First(&identifyStatus, parcel.IdentifyStatus).Error; err != nil {
	// 	identifyStatus = entity.IdentifyStatus{} // ใช้ค่าเริ่มต้น
	// }

	var identifyStatus entity.IdentifyStatus
    if err := db.First(&identifyStatus, parcel.IdentifyStatusID).Error; err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "IdentifyStatus ไม่ถูกต้อง"})
        return
    }

	var getItemStatus entity.GetItemStatus
	if err := db.First(&getItemStatus, parcel.GetItemStatus).Error; err != nil {
		getItemStatus = entity.GetItemStatus{} // ใช้ค่าเริ่มต้น
	}

	var employee entity.Employee
	if err := db.First(&employee, parcel.Employee).Error; err != nil {
		employee = entity.Employee{} // ใช้ค่าเริ่มต้น
	}

	var member entity.Member
	if err := db.First(&member, parcel.MemberID).Error; err != nil {
		member = entity.Member{} // ใช้ค่าเริ่มต้น
	}

	u := entity.Parcel{
		Description: parcel.Description, 
		EmployeeReceivedDate:  parcel.EmployeeReceivedDate,  
		MemberPickupDate:     parcel.MemberPickupDate,     
		ParcelPicture :  parcel.ParcelPicture,
		Weight: parcel.Weight,

		IdentifyStatusID:  parcel.IdentifyStatusID,
		IdentifyStatus:    identifyStatus, // โยงความสัมพันธ์กับ Entity 
		
		GetItemStatusID: parcel.GetItemStatusID,
		GetItemStatus: getItemStatus,//โยงความสัมพันธ์กับ Entity 
		
		MemberID: parcel.MemberID,
		Member: member,

		EmployeeID: parcel.EmployeeID,
		Employee : employee,
	} 

	if err := db.Create(&u).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }
    c.JSON(http.StatusCreated, gin.H{"message": "บันทึกข้อมูลพัสดุสำเร็จ"})
}

func UpdateParcel(c *gin.Context) {
	var parcel entity.Parcel
	parcelID := c.Param("id")
 
	db := config.DB()
	result := db.First(&parcel, parcelID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบพัสดุ"})
		return
	}
 
	if err := c.ShouldBindJSON(&parcel); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}
 
	result = db.Save(&parcel)
	if result.Error != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "แก้ไขข้อมูลไม่สำเร็จ"})
		return
	}
 
	c.JSON(http.StatusOK, gin.H{"message": "แก้ไขข้อมูลสำเร็จ"})
 }

 func PickupParcel(c *gin.Context) {
	var parcel entity.Parcel
	parcelID := c.Param("id")
 
	db := config.DB()
	result := db.First(&parcel, parcelID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบพัสดุ"})
		return
	}
 
	if err := c.ShouldBindJSON(&parcel); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}
 
	result = db.Save(&parcel)
	if result.Error != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "รับพัสดุไม่สำเร็จ"})
		return
	}
 
	c.JSON(http.StatusOK, gin.H{"message": "รับพัสดุสำเร็จ"})
 }

func DeleteParcel(c *gin.Context) {
	id := c.Param("id")

	db := config.DB()

	var parcel entity.Parcel
	if err := db.First(&parcel, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบพัสดุ"})
		return
	}

	tx := db.Begin()
	if tx.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to start transaction"})
		return
	}

	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Transaction failed: "})
		}
	}()

	// Soft delete member
	if err := tx.Model(&parcel).Update("deleted_at", time.Now()).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	if err := tx.Commit().Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ลบข้อมูลไม่สำเร็จ"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "ลบข้อมูลสำเร็จ"})
}



