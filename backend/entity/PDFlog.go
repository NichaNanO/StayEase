package entity


import ("gorm.io/gorm"
		"time" )
		
		
type PDFLog struct {
	gorm.Model
	BillingID   uint			`valid:"required~BillingID is required" `
	PDFStatusID    uint			`valid:"required~PDFStatusID is required" `
	ErrorMessage string			//optional
	CreatedAt   time.Time		`valid:"required~CreatedAt is required" `
	MemberID    uint			`valid:"required~MemberID is required" `

	Billing Billing				`gorm:"foreignKey:BillingID"`
	Member  Member				`gorm:"foreignKey:MemberID"`
	PDFStatus  PDFStatus		`gorm:"foreignKey:PDFStatusID"`
}