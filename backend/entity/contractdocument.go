package entity

import (
	"time"

	//"github.com/asaskevich/govalidator"
	"gorm.io/gorm"
)

type ContractDocument struct {
	gorm.Model
	ID         uint      `gorm:"primaryKey" json:"document_id"`
	FileName   string    `valid:"required~FileName is required"`
	UploadDate time.Time `valid:"required~UploadDate is required"`
	FileURL    string    `valid:"required~FileURL is required"`
	Signature  string    `valid:"required~Signature is required"`

	// Foreign Key
	ContractID uint `json:"contract_id"`

	// Relationships
	Contract Contract `gorm:"foreignKey:ContractID" json:"contract"`
}
