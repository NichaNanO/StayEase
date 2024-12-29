package entity

import "gorm.io/gorm"

type GetItemStatus struct {
    gorm.Model
    Status  string
    Parcels []Parcel `gorm:"foreignKey:GetItemStatusID"`
}