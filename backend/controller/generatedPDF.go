package controller

import (
	"net/http"
	"github.com/sut67/team02/config"
   "github.com/sut67/team02/entity"
	"os"
	"path/filepath"
	"encoding/json"
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
)


func GetGeneratedPDFs(c *gin.Context) {
	var generatedPDFs []entity.GeneratedPDF

	db := config.DB()
	if err := db.Preload("Billing").Preload("PDFStatus").Find(&generatedPDFs).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to retrieve generated PDFs"})
		return
	}

	c.JSON(http.StatusOK, &generatedPDFs)
}

func UploadGeneratedPDF(c *gin.Context) {
    // รับข้อมูลจาก request
    bill := c.PostForm("bill")
    fmt.Println("Received bill data:", bill)

    var billData entity.GeneratedPDF
    if err := json.Unmarshal([]byte(bill), &billData); err != nil {
        fmt.Println("Error unmarshalling bill data:", err)
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid bill data"})
        return
    }

    // ตรวจสอบไฟล์
    file, err := c.FormFile("file")
    if err != nil {
        fmt.Println("Error receiving file:", err)
        c.JSON(http.StatusBadRequest, gin.H{"error": "File is required"})
        return
    }

    // ตรวจสอบชนิดไฟล์
    if !strings.HasSuffix(strings.ToLower(file.Filename), ".pdf") {
        fmt.Println("Error: Invalid file type")
        c.JSON(http.StatusBadRequest, gin.H{"error": "Only PDF files are allowed"})
        return
    }


    // สร้าง directory ถ้ายังไม่มี
    uploadDir := "./uploads"
    if err := os.MkdirAll(uploadDir, os.ModePerm); err != nil {
        fmt.Println("Error creating upload directory:", err)
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create upload directory"})
        return
    }

    // เก็บไฟล์ใน directory
    safeFileName := filepath.Base(file.Filename) // ป้องกันการใช้ path อันตราย
    filePath := filepath.ToSlash(filepath.Join(uploadDir, safeFileName))

    if err := c.SaveUploadedFile(file, filePath); err != nil {
        fmt.Println("Error saving file:", err)
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save file"})
        return
    }

    fmt.Println("Uploaded file path:", filePath)

    // บันทึกข้อมูลลงฐานข้อมูล
    db := config.DB()
    newGeneratedPDF := entity.GeneratedPDF{
        BillingID:   billData.BillingID,
        FileName:    safeFileName,
        FilePath:    filePath,
        PDFStatusID: 1,
    }
    if err := db.Create(&newGeneratedPDF).Error; err != nil {
        fmt.Println("Error saving PDF data to database:", err)
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save file data to database"})
        return
    }

    // ตอบกลับ frontend
    c.JSON(http.StatusOK, gin.H{
        "message": "File uploaded successfully",
        "filePath": filePath,
        "fileName": safeFileName,
        "billingID": billData.BillingID,
    })
}






func GetGeneratedPDFByID(c *gin.Context) {
	id := c.Param("id")
	var generatedPDF entity.GeneratedPDF

	db := config.DB()
	if err := db.Preload("Billing").Preload("PDFStatus").First(&generatedPDF, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Generated PDF not found"})
		return
	}

	c.JSON(http.StatusOK, &generatedPDF)
}


func GetGeneratedPDFByBillingID(c *gin.Context) {
	billingID := c.Param("billingID") 
	var generatedPDFs []entity.GeneratedPDF

	db := config.DB()
	
	if err := db.Preload("Billing").Preload("PDFStatus").Where("billing_id = ?", billingID).Find(&generatedPDFs).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to retrieve generated PDFs by BillingID"})
		return
	}

	
	if len(generatedPDFs) == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "No Generated PDFs found for the given BillingID"})
		return
	}

	c.JSON(http.StatusOK, &generatedPDFs)
}


func CreateGeneratedPDF(c *gin.Context) {
	var input entity.GeneratedPDF

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	db := config.DB()
	if err := db.Create(&input).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create generated PDF"})
		return
	}

	c.JSON(http.StatusCreated, &input)
}


func UpdateGeneratedPDF(c *gin.Context) {
	id := c.Param("id")
	var generatedPDF entity.GeneratedPDF

	db := config.DB()
	if err := db.First(&generatedPDF, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Generated PDF not found"})
		return
	}

	if err := c.ShouldBindJSON(&generatedPDF); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if err := db.Save(&generatedPDF).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update generated PDF"})
		return
	}

	c.JSON(http.StatusOK, &generatedPDF)
}


func DeleteGeneratedPDF(c *gin.Context) {
	id := c.Param("id")
	var generatedPDF entity.GeneratedPDF

	db := config.DB()
	if err := db.First(&generatedPDF, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Generated PDF not found"})
		return
	}

	if err := db.Delete(&generatedPDF).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete generated PDF"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Generated PDF deleted successfully"})
}
