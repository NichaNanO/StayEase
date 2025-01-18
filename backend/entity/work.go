package entity

import (
	"time"
	"gorm.io/gorm"
)

type Work struct{
	gorm.Model
	Description          string `valid:"required~Description is required"`
	StartDate 			time.Time `valid:"required~StartDate is required"`
	FinishDate    		*time.Time
	WorkExpenses		float64 `valid:"float~WorkExpenses must be a valid number ,range(0|100000)~WorkExpenses must be a positive number"`

	// Fk พนักงาน
	EmployeeID uint 
    Employee   Employee `gorm:"foreignKey:EmployeeID"`

    // FK ผู้สั่งงาน
    MemberID uint `valid:"required~MemberID is required"`
    Member   Member `gorm:"foreignKey:MemberID"`

	// FK สถานะงาน
	TaskStatusID uint `valid:"required~TaskStatusID is required"`
	TaskStatus TaskStatus `gorm:"foreignKey:TaskStatusID"`

	// FK ประเภทงาน
	ServiceTypeID uint `valid:"required~ServiceTypeID is required"`
	ServiceType ServiceType `gorm:"foreignKey:ServiceTypeID"`

	//FK ห้อง
	RoomID        uint
	Room          Room        `gorm:"foreignKey:RoomID"`
}