package entity

import "gorm.io/gorm"

type TaskStatus struct {
    gorm.Model
    WorkStatus  string
    Works []Work `gorm:"foreignKey:TaskStatusID"`
}