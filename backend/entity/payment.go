package entity

import "time"

type Payment struct {
    ID           uint      `gorm:"primaryKey" json:"id"`
    PaymentDate  time.Time `valid:"required~PaymentDate is required"`
    AmountPaid   float64  `valid:"required~AmountPaid is required"`
    Slip string `valid:"required~Slip is required" json:"slip"`

    // Foreign Keys
    MemberID       uint `json:"member_id"`
    EmployeeID     uint `json:"employee_id"`
    BillingID      uint

    // Relationships
    Member       Member         `gorm:"foreignKey:MemberID" json:"member"`
    Employee     Employee       `gorm:"foreignKey:EmployeeID" json:"employee"`
    Billing      Billing        `gorm:"foreignKey:BillingID"` 
}
