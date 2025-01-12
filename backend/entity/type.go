package entity

import (
	"gorm.io/gorm"
)

// Entity: Type
type Type struct {
    gorm.Model
    TypeName string `valid:"required~TypeName is required"`
}
