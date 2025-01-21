package controller

import (
	"net/http"
	"time"
	//"strconv"
	"github.com/sut67/team02/config"
    "github.com/sut67/team02/entity"
	"github.com/gin-gonic/gin"
	//"golang.org/x/crypto/bcrypt"
	//"gorm.io/gorm"
)

func GetWorks(c *gin.Context) {
	var works []entity.Work
 
	db := config.DB()
	results := db.Preload("TaskStatus").Preload("ServiceType").Preload("Employee").Preload("Member").Preload("Room").Order("created_at Desc").Find(&works)

	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, works)
}

func GetWorkByID(c *gin.Context) {
    ID := c.Param("id")
	var work entity.Work

	db := config.DB()
	results := db.Preload("TaskStatus").Preload("ServiceType").Preload("Employee").Preload("Member").Preload("Room").First(&work, ID)
	if results.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": results.Error.Error()})
		return
	}
	if work.ID == 0 {
		c.JSON(http.StatusNoContent, gin.H{})
		return
	}
	c.JSON(http.StatusOK, work)
}

func CreateWork(c *gin.Context) {
	var work entity.Work

	// bind เข้าตัวแปร employee
	if err := c.ShouldBindJSON(&work); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB()
	
	var serviceType entity.ServiceType
    if err := db.First(&serviceType,work.ServiceTypeID).Error; err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ServiceType ไม่ถูกต้อง"})
        return
    }

	work.TaskStatusID = 1 //set pending
	var taskStatus entity.TaskStatus
	if err := db.First(&taskStatus, work.TaskStatusID).Error; err != nil {
		taskStatus = entity.TaskStatus{} // ใช้ค่าเริ่มต้น
	}

	var employee entity.Employee
	if err := db.First(&employee, work.EmployeeID).Error; err != nil {
		employee = entity.Employee{} // ใช้ค่าเริ่มต้น
	}

	var member entity.Member
	if err := db.First(&member, work.MemberID).Error; err != nil {
		member = entity.Member{} // ใช้ค่าเริ่มต้น
	}

	var room entity.Room
	if err := db.First(&room, work.RoomID).Error; err != nil {
		room = entity.Room{} // ใช้ค่าเริ่มต้น
	}

	u := entity.Work{
		Description: work.Description, 
		StartDate:  work.StartDate,  
		FinishDate:     work.FinishDate,     
		WorkExpenses :  work.WorkExpenses,

		ServiceTypeID:  work.ServiceTypeID,
		ServiceType:    serviceType, // โยงความสัมพันธ์กับ Entity 
		
		TaskStatusID: work.TaskStatusID,
		TaskStatus: taskStatus,//โยงความสัมพันธ์กับ Entity 
		
		MemberID: work.MemberID,
		Member: member,

		EmployeeID: work.EmployeeID,
		Employee : employee,

		RoomID: work.RoomID,
		Room: room,
	} 

	if err := db.Create(&u).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }
    c.JSON(http.StatusCreated, gin.H{"message": "บันทึกคำขอสำเร็จ"})
}

func AssignedWork(c *gin.Context) {
	var work entity.Work
	workID := c.Param("id")
 
	db := config.DB()
	result := db.First(&work, workID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบคำขอ'"})
		return
	}
 
	if err := c.ShouldBindJSON(&work); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}
 
	result = db.Save(&work)
	if result.Error != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "มอบหมายงานไม่สำเร็จ"})
		return
	}
 
	c.JSON(http.StatusOK, gin.H{"message": "มอบหมายงานสำเร็จ"})
}

func CompletedWork(c *gin.Context) {
	var work entity.Work
	workID := c.Param("id")
 
	db := config.DB()
	result := db.First(&work, workID)
	if result.Error != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบคำขอ'"})
		return
	}
 
	if err := c.ShouldBindJSON(&work); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bad request, unable to map payload"})
		return
	}
 
	result = db.Save(&work)
	if result.Error != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "บันทึกทำงานไม่สำเร็จ"})
		return
	}
 
	c.JSON(http.StatusOK, gin.H{"message": "ทำงานสำเร็จ"})
}

func DeleteWork(c *gin.Context) {
	id := c.Param("id")

	db := config.DB()

	var work entity.Work
	if err := db.First(&work, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "ไม่พบคำขอ"})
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
	if err := tx.Model(&work).Update("deleted_at", time.Now()).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	if err := tx.Commit().Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "ลบคำขอไม่สำเร็จ"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "ลบคำขอสำเร็จ"})
}
func GetWorkByYearAndMount(c *gin.Context){
	db:=config.DB()
	var works []entity.Work

	year := c.Query("Year")
    month := c.Query("Month")

	if year == "" || month == "" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "กรุณาระบุ Year และ Month"})
        return
    }
//
	if err := db.Where("year = ? AND month = ?", year, month).Find(&works).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถดึงข้อมูลงานได้: " + err.Error()})
        return
    }
	c.JSON(http.StatusOK, gin.H{"data": works})
}