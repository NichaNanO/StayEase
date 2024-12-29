package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestContractDocumentValidation(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run(`FileName is required`, func(t *testing.T) {
		doc := entity.ContractDocument{
			FileName:   "",
			UploadDate: time.Now(),
			FileURL:    "https://example.com/document.pdf",
			Signature:  "sample-signature",
			ContractID: 1,
		}

		ok, err := govalidator.ValidateStruct(doc)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("FileName is required"))
	})

	t.Run(`UploadDate is required`, func(t *testing.T) {
		doc := entity.ContractDocument{
			FileName:   "contract.pdf",
			UploadDate: time.Time{},
			FileURL:    "https://example.com/document.pdf",
			Signature:  "sample-signature",
			ContractID: 1,
		}

		ok, err := govalidator.ValidateStruct(doc)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("UploadDate is required"))
	})

	t.Run(`FileURL is required`, func(t *testing.T) {
		doc := entity.ContractDocument{
			FileName:   "contract.pdf",
			UploadDate: time.Now(),
			FileURL:    "",
			Signature:  "sample-signature",
			ContractID: 1,
		}

		ok, err := govalidator.ValidateStruct(doc)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("FileURL is required"))

		ok, err = govalidator.ValidateStruct(doc)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("FileURL is required"))
	})

	t.Run(`Signature is required`, func(t *testing.T) {
		doc := entity.ContractDocument{
			FileName:   "contract.pdf",
			UploadDate: time.Now(),
			FileURL:    "https://example.com/document.pdf",
			Signature:  "",
			ContractID: 1,
		}

		ok, err := govalidator.ValidateStruct(doc)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Signature is required"))
	})

	
	t.Run(`Valid ContractDocument`, func(t *testing.T) {
		// สร้าง Employee
		employee := entity.Employee{
			FirstName:   "Thanawit",       // ระบุชื่อ
			LastName:    "Yanangam",      // ระบุนามสกุล
			PhoneNumber: "0123456789",    // ระบุเบอร์โทร
			NationalId:  "1234567890123", // ระบุหมายเลขประจำตัวประชาชน
			Email:       "thanawit@example.com", // ระบุอีเมล
			Password:    "securepassword", // ระบุรหัสผ่าน
			Profile:     "Admin Profile", // ระบุโปรไฟล์
			GenderID:    1,               // ระบุเพศ
			PositionID:  1,               // ระบุตำแหน่งงาน
		}

		// สร้าง Room
		room := entity.Room{
			RoomName:   "7101",   // ระบุชื่อห้อง
			RoomRent:   2900,     // ระบุค่าเช่าห้อง
			RoomLimit:  2,        // ระบุจำนวนคนในห้อง
			DateCreate: time.Now(), // ระบุวันที่สร้าง
			RoomTypeID: 1,        // ระบุประเภทห้อง
			PetAllowID: 1,        // ระบุอนุญาตสัตว์เลี้ยง
			EmployeeID: 1,        // เชื่อมโยง Employee
			Employee:   employee, // กำหนด Employee
		}

		// สร้าง ContractType
		contractType := entity.ContractType{
			ContractName:   "Monthly Rent", // ระบุชื่อสัญญา
			DurationMonths: 12,            // ระบุระยะเวลาสัญญา
			MonthlyRent:    5000,          // ระบุค่าเช่ารายเดือน
		}

		// สร้าง Member
		member := entity.Member{
			FirstName:   "John",
			LastName:    "Doe",
			PhoneNumber: "0987654321",
			NationalId:  "9876543210987",
			Email:       "john.doe@example.com",
			Password:    "securepassword",
			Profile:     "Tenant Profile",
			GenderID:    1,
			PositionID:  2,
			EmployeeID:  1,
			Employee:    employee,
		}

		// สร้าง Contract
		contract := entity.Contract{
			StartDate:       time.Now(),
			EndDate:         time.Now().AddDate(0, 1, 0),
			SecurityDeposit: 1000,
			ImageURL:        "https://example.com/image.png",
			Signature:       "contract-signature",
			ContractType:    contractType,
			Member:          member,
			Room:            room,
			Employee :employee,
		}

		// สร้าง ContractDocument
		doc := entity.ContractDocument{
			FileName:   "contract.pdf",
			UploadDate: time.Now(),
			FileURL:    "https://example.com/document.pdf",
			Signature:  "sample-signature",
			ContractID: 1,
			Contract:   contract,
		}

		// ตรวจสอบ Validation
		ok, err := govalidator.ValidateStruct(doc)

		if !ok {
			t.Logf("Validation failed: %v", err.Error())
		}

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

}
