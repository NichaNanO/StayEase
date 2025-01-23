package entity

import (
	"gorm.io/gorm"
    "time"
)

type News struct {
    gorm.Model
    Title        string    `json:"title" valid:"required~Title is required , runelength(1|100)~Title must be between 1 and 100 characters"`
    Content      string    `json:"content" valid:"required~Content is required"`
    Picture      string    `json:"picture" valid:"required~Picture is required"`
    ReleaseDate time.Time  `json:"release_date" valid:"required~DateRequested is release_date"`

    TagID        uint      `json:"tag_id" valid:"required~TagID is required"`
    Tag          *Tag      `gorm:"foreignKey:TagID" json:"tag"`

	AudienceGroupID        uint      `json:"audiencegroup_id" valid:"required~AudienceGroupID is required"`
    AudienceGroup          *Audiencegroup       `gorm:"foreignKey:AudienceGroupID" json:"audience_group"`

    EmployeeID uint `valid:"required~EmployeeID is required"`
    Employee   Employee `gorm:"foreignKey:EmployeeID"`
}
