package entity

import "gorm.io/gorm"

type Usage struct {
	gorm.Model
	RoomID     			uint    	`valid:"required~RoomID is required"`
    WaterUsed       	int64 		//optional
    ElectricityUsed 	int64 		//optional
	TotalCost 			float64 	//optional
	Month 				uint 		`valid:"required~Month is required, range(1|12)~Month must be between 1 and 12"`
	Year  				uint 		`valid:"required~Year is required, range(1000|9999)~Year must be a 4 digit number"`
    

	Room     	Room     	`gorm:"foreignKey:RoomID" `
	//Fee     	Fee     	`gorm:"foreignKey:FeeID" `

	
}
