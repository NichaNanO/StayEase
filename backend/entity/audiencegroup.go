package entity

import (
	"gorm.io/gorm"
)

// Entity: Status
type Audiencegroup struct {
    gorm.Model
    AudiencegroupName string `json:"audiencegroup_name" valid:"required~AudiencegroupName is required"`
}
