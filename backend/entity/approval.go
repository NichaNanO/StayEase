package entity

import (
	"gorm.io/gorm"
	"time"
)

// Entity: Approval
type Approval struct {
    gorm.Model
    ApprovalDate time.Time `json:"approval_date" valid:"required~ApprovalDate is required"`
    Notes        string    `json:"notes" valid:"required~Notes is required"`
    RequestID    uint      `json:"request_id" valid:"required~RequestID is invalid"` // ใช้ 'required' แทน 'min(1)'
    Request      Request   `gorm:"foreignKey:RequestID" json:"request"`

	
}
