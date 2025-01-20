package entity

import (
	"gorm.io/gorm"
	"time"
)

type Billing struct {
	gorm.Model
	BillDate      time.Time     `gorm:"type:date" valid:"required~BillDate is required"`
	DueDate       time.Time     `gorm:"type:date" valid:"required~DueDate is required"`
	Note          string        `gorm:"type:text;null"` 
	Total         float64       `valid:"float~Invalid float value,required~Total is required"`
	InvoiceNumber string        `valid:"required~InvoiceNumber is required"`

	RoomID        uint          `valid:"required~RoomID is required"`
	MemberID      uint          `valid:"required~MemberID is required"`
	BillStatusID  uint          `valid:"required~BillStatusID is required"`

	Member        Member        `gorm:"foreignKey:MemberID"`
	Room          Room          `gorm:"foreignKey:RoomID"`
	BillStatus    BillStatus    `gorm:"foreignKey:BillStatusID"`
	GeneratedPDF  *GeneratedPDF `gorm:"foreignKey:BillingID"`
}

