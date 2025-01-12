package entity

import (
	"gorm.io/gorm"
)

// Entity: Status
type Status struct {
    gorm.Model
    Status string `valid:"required~Status is required"`
}
