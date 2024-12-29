package entity

import "time"

type Contract struct {
    ID              uint      `gorm:"primaryKey" json:"id"` 
    StartDate       time.Time `json:"start_date" valid:"required~StartDate is required"`
    EndDate         time.Time `json:"end_date" valid:"required~EndDate is required"`
    SecurityDeposit uint      `json:"security_deposit" valid:"required~SecurityDeposit is required"`
    Note            string    `json:"note"` // หมายเหตุ
    ImageURL      string `json:"image_url" valid:"required~ImageURL is required"`      // URL ของรูปภาพ
    Signature     string `json:"signature" valid:"required~Signature is required"`    // URL ของลายเซ็นต์

    // Foreign Keys
    MemberID       uint `json:"member_id"`       // เชื่อมโยงกับ Member
    EmployeeID     uint `json:"employee_id"`     // เชื่อมโยงกับ Employee
    RoomID         uint `json:"room_id"`         // เชื่อมโยงกับ Room
    ContractTypeID uint `json:"contract_type_id"` // เชื่อมโยงกับ ContractType
    StatusID       uint `json:"status_id"`       // เชื่อมโยงกับ ContractStatus

    // Relationships
    Member       Member       `gorm:"foreignKey:MemberID" json:"member"`        // เชื่อมโยงกับ Member
    Employee     Employee     `gorm:"foreignKey:EmployeeID" json:"employee"`    // เชื่อมโยงกับ Employee
    Room         Room         `gorm:"foreignKey:RoomID" json:"room"`           // เชื่อมโยงกับ Room
    ContractType ContractType `gorm:"foreignKey:ContractTypeID" json:"contract_type"` // เชื่อมโยงกับ ContractType
    Status       ContractStatus `gorm:"foreignKey:StatusID" json:"status"` // เชื่อมโยงกับ ContractStatus

}
