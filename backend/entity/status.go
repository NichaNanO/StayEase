package entity

import (
	"gorm.io/gorm"
)

// Entity: Status
type Status struct {
    gorm.Model
    Status string `json:"status" valid:"required~Status is required"`
}
