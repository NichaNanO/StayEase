package entity


import ("gorm.io/gorm" )

type BillStatus struct {
	gorm.Model
	Status       string `valid:"required~Status is required" `
}
