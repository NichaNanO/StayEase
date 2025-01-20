package controller

import (
	"net/http"

	"github.com/sut67/team02/config"
	"github.com/sut67/team02/entity"
	
	"github.com/gin-gonic/gin"
	"time"
	"fmt"
)


func GetBills(c *gin.Context) {
	db := config.DB()
	var billings []entity.Billing
	result := db.Preload("Member").Preload("BillStatus").Preload("Room").Find(&billings)
	if result.Error!= nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}
	c.JSON(http.StatusOK, billings)
}

func GetBillByMemberID(c *gin.Context) {
    // รับ MemberID จากพารามิเตอร์ URL
    memberID := c.Param("memberID")
    fmt.Println("Received MemberID:", memberID)

    var billings []entity.Billing
	db := config.DB()

    // Query ดึงข้อมูลจากฐานข้อมูลพร้อม Preload ตารางที่เกี่ยวข้อง
    result := db.Preload("Member").
        Preload("Room").
        Preload("BillStatus").
        Preload("GeneratedPDF").
        Where("member_id = ?", memberID).Find(&billings)

    // ตรวจสอบว่ามี Error หรือไม่
    if result.Error != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": result.Error.Error()})
        return
    }

    // ตรวจสอบว่ามีผลลัพธ์หรือไม่
    if len(billings) == 0 {
        c.JSON(http.StatusNoContent, gin.H{})
        return
    }

    // ส่งผลลัพธ์กลับในรูปแบบ JSON
    c.JSON(http.StatusOK, billings)
}





func CreateBill(c *gin.Context) {
    db := config.DB()

    var input struct {
        BillDate       	time.Time  
        DueDate       	time.Time  
        Note			string 
		Total			float64
		RoomID 			uint
		MemberID		uint
		BillStatusID 	uint
		InvoiceNumber	string		
    }


    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "ข้อมูลที่ส่งมาไม่ถูกต้อง: " + err.Error()})
        return
    }


    bill := entity.Billing{
        BillDate:       input.BillDate,
        DueDate:       	input.DueDate,
        Note: 			input.Note,
		Total: 			input.Total,
		RoomID: 		input.RoomID,
		MemberID: 		input.MemberID,
		BillStatusID: 	input.BillStatusID,
		InvoiceNumber:  input.InvoiceNumber,
    }
    if err := db.Create(&bill).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "ไม่สามารถบันทึกข้อมูลได้"})
        return
    }
	

    c.JSON(http.StatusCreated, gin.H{"message": "สร้างบิลสำเร็จ", "data": bill})
}
