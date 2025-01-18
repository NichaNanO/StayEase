package entity


import ("gorm.io/gorm" )

type PDFStatus struct {
	gorm.Model
	Status   string `valid:"required~Status is required" `
}