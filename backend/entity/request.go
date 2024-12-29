package entity

import (
	"gorm.io/gorm"
    "time"
)

// Entity: Request
type Request struct {
    gorm.Model
    ItemName      string    `json:"item_name" valid:"required~ItemName is required"`
    Quantity      uint      `json:"quantity" valid:"required~Quantity is required"`
    Note          string    `json:"note" valid:"required~Note is required"`
    DateRequested time.Time `json:"date_requested" valid:"required~DateRequested is required"`

    TypeID        uint      `json:"type_id" valid:"required~TypeID is required"`
    Type          *Type     `gorm:"foreignKey:TypeID" json:"type"`

   

    StatusID      uint      `json:"status_id" valid:"required~StatusID is required"`
    Status        *Status   `gorm:"foreignKey:StatusID" json:"status"`
}
