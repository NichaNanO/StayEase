package entity

import (
	"time"

	"gorm.io/gorm"
)

type Parcel struct {
    gorm.Model
    Description          string `valid:"required~Description is required"`
    EmployeeReceivedDate *time.Time `valid:"required~EmployeeReceivedDate is required"`
    MemberPickupDate     *time.Time
    ParcelPicture        string  `gorm:"type:longtext"`
    Weight float64`valid:"float~Weight must be a valid number ,range(0|1000)~Weight must be a positive number"`

    // FK เพื่อบอกประเภทพัสดุ
    IdentifyStatusID uint `valid:"required~IdentifyStatusID is required"`
    IdentifyStatus   IdentifyStatus `gorm:"foreignKey:IdentifyStatusID"`

    // FK บอกสถานะพัสดุ
    GetItemStatusID uint `valid:"required~GetItemStatusID is required"`
    GetItemStatus   GetItemStatus   `gorm:"foreignKey:GetItemStatusID"`

    // FK บอกผู้ลงพัสดุ
    EmployeeID uint `valid:"required~EmployeeID is required"`
    Employee   Employee `gorm:"foreignKey:EmployeeID"`

    // FK ผู้รับ
    MemberID uint
    Member   Member `gorm:"foreignKey:MemberID"`
}