package entity

import (
	"gorm.io/gorm"
)

type ContractType struct {
	gorm.Model
	ID             uint   `gorm:"primaryKey" json:"contract_type_id"`
	ContractName   string `json:"contract_name" valid:"required~ContractName is required"`
	MonthlyRent    uint   `json:"monthly_rent" valid:"required~MonthlyRent is required,range(1|100000)~MonthlyRent must be between 1 and 100000"`
	DurationMonths uint   `json:"duration_months" valid:"required~DurationMonths is required,range(1|120)~DurationMonths must be between 1 and 120"`

	// Relationships
	Contracts []Contract `gorm:"foreignKey:ContractTypeID" json:"contracts"`
}