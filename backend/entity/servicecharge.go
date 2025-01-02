package entity

import "gorm.io/gorm"

type ServiceCharge struct {
	gorm.Model
	RoomID     		uint    	`valid:"required~RoomID is required"`
	ServiceType   	string  	`valid:"required~ServiceType is required"`
	Amount   		float64 	`valid:"required~Amount is required"`
	Month 			uint 		`valid:"required~Month is required, range(1|12)~Month must be between 1 and 12"`
	Year  			uint 		`valid:"required~Year is required, range(1000|9999)~Year must be a 4 digit number"`
	Note			string
	
	Room     Room     `gorm:"foreignKey:RoomID" `

}
