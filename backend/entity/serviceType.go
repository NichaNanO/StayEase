package entity

import "gorm.io/gorm"

type ServiceType struct {
    gorm.Model
    ServiceName  string
	Cost float64
    Works []Work `gorm:"foreignKey:ServiceTypeID"`
}