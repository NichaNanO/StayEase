package entity

import (
	"gorm.io/gorm"
)

// Entity: Status
type Tag struct {
    gorm.Model
    TagName string `json:"tag_name" valid:"required~TagName is required"`
}
