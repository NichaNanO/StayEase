package entity

import (
	"gorm.io/gorm"
    "time"
)

// Entity: Request
type Request struct {
    gorm.Model
    ItemName      string    `valid:"required~ItemName is required"`
    Quantity      uint      `valid:"required~Quantity is required"`
    Note          string    `valid:"required~Note is required"`
    DateRequested time.Time `valid:"required~DateRequested is required"`

    TypeID        uint      `valid:"required~TypeID is required"`
    Type          *Type     `gorm:"foreignKey:TypeID"`

   

    StatusID      uint      `valid:"required~StatusID is required"`
    Status        *Status   `gorm:"foreignKey:StatusID"`
}
