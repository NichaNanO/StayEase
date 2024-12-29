package entity

import (
	"time"

	"gorm.io/gorm"
)

type ContractDocument struct {
	gorm.Model
	ID         uint      `gorm:"primaryKey" json:"document_id"`
	FileName   string    `json:"file_name" valid:"required~FileName is required"`
	UploadDate time.Time `json:"upload_date" valid:"required~UploadDate is required"`
	FileURL    string    `json:"file_url" valid:"required~FileURL is required"`
	Signature  string    `json:"signature" valid:"required~Signature is required"`

	// Foreign Key
	ContractID uint `json:"contract_id"`

	// Relationships
	Contract Contract `gorm:"foreignKey:ContractID" json:"contract"`
}
