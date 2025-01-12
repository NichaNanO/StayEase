package unit

import (
	//"fmt"
	"time"
	"github.com/sut67/team02/entity"
	"testing"

	"github.com/asaskevich/govalidator"
	. `github.com/onsi/gomega`
)

func TestDescription(t *testing.T) {

	g := NewGomegaWithT(t)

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

	t.Run(`Description is required`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")


		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "", //ผิดตรงนี้
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,

		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("Description is required"))
	})

	t.Run(`Description is valid`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230",
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestEmployeeReceivedDate(t *testing.T) {

	g := NewGomegaWithT(t)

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
	t.Run(`EmployeeReceivedDate is required`, func(t *testing.T) {
		//employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")
		var employeeReceivedDate *time.Time = nil
		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230", 
			EmployeeReceivedDate: employeeReceivedDate, //ผิดตรงนี้
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("EmployeeReceivedDate is required"))
	})

	t.Run(`EmployeeReceivedDate is valid`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230",
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestWeight(t *testing.T) {

	g := NewGomegaWithT(t)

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

	t.Run(`Weight must be a positive number`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230", 
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               -1, //ผิดตรงนี้
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("Weight must be a positive number"))
	})

	t.Run(`Weight is valid`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230",
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestIdentifyStatusID(t *testing.T) {

	g := NewGomegaWithT(t)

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

	t.Run(`IdentifyStatusID is required`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230", 
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     0, //ผิดตรงนี้
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("IdentifyStatusID is required"))
	})

	t.Run(`IdentifyStatusID is valid`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230",
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestGetItemStatusID(t *testing.T) {

	g := NewGomegaWithT(t)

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

	t.Run(`GetItemStatusID is required`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230", 
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2, 
			GetItemStatusID:      0, //ผิดตรงนี้
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("GetItemStatusID is required"))
	})

	t.Run(`GetItemStatusID is valid`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230",
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestEmployeeID(t *testing.T) {

	g := NewGomegaWithT(t)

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
	
	t.Run(`EmployeeID is required`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230", 
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2, 
			GetItemStatusID:      1, //ผิดตรงนี้
			EmployeeID:           0,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("EmployeeID is required"))
	})

	t.Run(`EmployeeID is valid`, func(t *testing.T) {
		employeeReceivedDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		memberPickupDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Parcel{
			Description:          "ส่งจาก 248/49 ซอย 4 หมู่บ้านคหบดี ตำบลสันผักหวาน หางดง เชียงใหม่ 50230",
			EmployeeReceivedDate: &employeeReceivedDate, // ใช้ pointer
			MemberPickupDate:     &memberPickupDate,     // ใช้ pointer
			ParcelPicture:        "",
			Weight:               12.1,
			IdentifyStatusID:     2,
			GetItemStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}