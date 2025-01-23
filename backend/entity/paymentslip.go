package entity

import "time"

type PaymentSlip struct {
    ID        uint      `gorm:"primaryKey" json:"id"`
    SlipFile  string    `gorm:"not null" `
    UploadDate time.Time `gorm:"not null" `

    // Foreign Key
    PaymentID uint `json:"payment_id"`

    // Relationship
    Payment Payment `gorm:"foreignKey:PaymentID" json:"payment"`
}
