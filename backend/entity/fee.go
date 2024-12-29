package entity


import ("gorm.io/gorm"
		"time" )
		
type Fee struct {
	gorm.Model
	FeeType       string   		`valid:"required~FeeType is required"`
	FeeRate       float64   	`valid:"required~FeeRate is required"`
	EffectiveDate time.Time 	`gorm:"type:date" valid:"required~EffectiveDate is required"`

}