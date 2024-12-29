package entity

import (
	"time"

	"gorm.io/gorm"
)

type UsageLog struct {
	gorm.Model
	RoomID     			uint    	`valid:"required~RoomID is required"`
	WaterUnit     		int64 		//optional
    ElectricityUnit		int64 		//optional
	DateRecord 			time.Time 	`gorm:"type:date" valid:"required~DateRecord is required"`
	
	Room     Room     `gorm:"foreignKey:RoomID"`
}
