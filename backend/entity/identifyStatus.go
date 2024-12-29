package entity

import "gorm.io/gorm"

type IdentifyStatus struct {
    gorm.Model
    Identify string
    Parcels  []Parcel `gorm:"foreignKey:IdentifyStatusID"`
}