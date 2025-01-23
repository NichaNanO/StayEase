package entity

import (
	"gorm.io/gorm"
	"time"
)

// Entity: Approval
type Approval struct {
    gorm.Model
    ApprovalDate time.Time `valid:"required~ApprovalDate is required"`
    Notes        string    `valid:"required~Notes is required"`
    
    RequestID    uint      `valid:"required~RequestID is invalid"` // ใช้ 'required' แทน 'min(1)'
    Request      Request   `gorm:"foreignKey:RequestID" `

    EmployeeID uint `valid:"required~EmployeeID is required"`
    Employee   Employee `gorm:"foreignKey:EmployeeID"`

	
}
