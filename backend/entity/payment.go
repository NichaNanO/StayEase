package entity

import "time"

type Payment struct {
    ID           uint      `gorm:"primaryKey" json:"id"`
    PaymentDate  time.Time `gorm:"not null"`
    AmountPaid   float64   `gorm:"not null"`
    Slip string `json:"slip"`

    // Foreign Keys
    MemberID       uint `json:"member_id"`
    EmployeeID     uint `json:"employee_id"`
    BillingID      uint

    // Relationships
    Member       Member         `gorm:"foreignKey:MemberID" json:"member"`
    Employee     Employee       `gorm:"foreignKey:EmployeeID" json:"employee"`
    Billing      Billing        `gorm:"foreignKey:BillingID"` 
    PaymentSlips []PaymentSlip  `gorm:"foreignKey:PaymentID" json:"payment_slips"`
}
