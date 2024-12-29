package entity

import (
	"gorm.io/gorm"
)

// Entity: Type
type Type struct {
    gorm.Model
    TypeName string `json:"type_name" valid:"required~TypeName is required"`
}
