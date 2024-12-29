package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestContractValidation(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run(`StartDate is required`, func(t *testing.T) {
		contract := entity.Contract{
			StartDate:       time.Time{},
			EndDate:         time.Now().AddDate(0, 1, 0),
			SecurityDeposit: 1000,
			MemberID:        1,
			EmployeeID:      1,
			RoomID:          1,
			ContractTypeID:  1,
			StatusID:        1,
		}

		ok, err := govalidator.ValidateStruct(contract)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("StartDate is required"))
	})

	t.Run(`EndDate is required`, func(t *testing.T) {
		contract := entity.Contract{
			StartDate:       time.Now(),
			EndDate:         time.Time{},
			SecurityDeposit: 1000,
			MemberID:        1,
			EmployeeID:      1,
			RoomID:          1,
			ContractTypeID:  1,
			StatusID:        1,
		}

		ok, err := govalidator.ValidateStruct(contract)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("EndDate is required"))
	})

	t.Run(`SecurityDeposit is required`, func(t *testing.T) {
		contract := entity.Contract{
			StartDate:       time.Now(),
			EndDate:         time.Now().AddDate(0, 1, 0),
			SecurityDeposit: 0,
			MemberID:        1,
			EmployeeID:      1,
			RoomID:          1,
			ContractTypeID:  1,
			StatusID:        1,
		}

		ok, err := govalidator.ValidateStruct(contract)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("SecurityDeposit is required"))
	})

	t.Run(`ImageURL is required`, func(t *testing.T) {
		contract := entity.Contract{
			StartDate:       time.Now(),
			EndDate:         time.Now().AddDate(0, 1, 0),
			SecurityDeposit: 1000,
			ImageURL:        "",
			Signature:       "https://example.com/signature.png",
			MemberID:        1,
			EmployeeID:      1,
			RoomID:          1,
			ContractTypeID:  1,
			StatusID:        1,
		}

		ok, err := govalidator.ValidateStruct(contract)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("ImageURL is required"))
	})

	t.Run(`Signature is required`, func(t *testing.T) {
		contract := entity.Contract{
			StartDate:       time.Now(),
			EndDate:         time.Now().AddDate(0, 1, 0),
			SecurityDeposit: 1000,
			ImageURL:        "https://example.com/image.png",
			Signature:       "",
			MemberID:        1,
			EmployeeID:      1,
			RoomID:          1,
			ContractTypeID:  1,
			StatusID:        1,
		}

		ok, err := govalidator.ValidateStruct(contract)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Signature is required"))
	})

	t.Run(`Valid Contract`, func(t *testing.T) {
		startDate, _ := time.Parse("2006-01-02", "2024-01-01")
		endDate, _ := time.Parse("2006-01-02", "2024-12-31")
		employee := entity.Employee{
			FirstName:"Thanawit",
			LastName:"Yanangam",
			PhoneNumber:"0123456789",		
			NationalId:"1234567890123",
			Email:"Thanawit@stayease.com",
			Password:"12345",
			Profile:"longtext",
			GenderID:uint(1),
			PositionID:uint(1),
		}
		member := entity.Member{
			FirstName:"Thanawit",
			LastName:"Yanangam",
			PhoneNumber:"0123456789",		
			NationalId:"1234567890123",
			Email:"Thanawit@stayease.com",
			Password:"12345",
			Profile:"longtext",
			EmployeeID:uint(1),
			Employee: employee,
			GenderID:uint(1),
			PositionID:uint(1),
		}
		room := entity.Room{
			RoomName:   "7101",
			RoomRent:   2900,
			RoomLimit:  2,
			DateCreate: time.Now(),
			RoomTypeID: uint(1),
			PetAllowID: uint(1),
			EmployeeID: uint(1),
			Employee: employee,
		}
		// สร้าง ContractType ที่มีฟิลด์ที่จำเป็น
		contractType := entity.ContractType{
			ContractName:    "Sample Contract",  // กำหนดค่า
			DurationMonths:  12,                 // กำหนดค่า
			MonthlyRent:     5000,               // กำหนดค่า
		}
	
		// สร้าง Contract โดยอ้างอิง ContractType
		contract := entity.Contract{
			StartDate:       startDate,
			EndDate:         endDate,
			SecurityDeposit: 1000,
			ImageURL:        "https://example.com/image.png",
			Signature:       "https://example.com/signature.png",
			MemberID:        1,
			Member: member,
			EmployeeID:      1,
			Employee: employee,
			RoomID:          1,
			Room: room,
			ContractTypeID:  contractType.ID, // อ้างอิง ContractType
			StatusID:        1,
			ContractType:    contractType,    // กำหนด ContractType
		}
	
		// ทดสอบการ validate
		ok, err := govalidator.ValidateStruct(contract)
		if !ok {
			t.Logf("Validation failed: %v", err.Error()) // เพิ่ม Debug ข้อผิดพลาด
		}
	
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
	
}
