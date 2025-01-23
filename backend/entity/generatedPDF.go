package entity

import (
	"gorm.io/gorm"
)

type GeneratedPDF struct {
	gorm.Model
	BillingID   uint      `valid:"required~BillingID is required"`
	FileName    string    `valid:"required~FileName is required"` 
	FilePath    string    `valid:"required~FilePath is required"` 
	PDFStatusID uint      `valid:"required~PDFStatusID is required"`

	// ความสัมพันธ์
	Billing    Billing    `gorm:"foreignKey:BillingID"`
	PDFStatus  PDFStatus  `gorm:"foreignKey:PDFStatusID"`
}
