package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"time"
)

func TestMonthYearServiceCharge(t *testing.T) {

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

	t.Run(`Month is required`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 0, 
			Year: 2024,
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Month is required"))
	})

	t.Run(`Month is out of range`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 13, // ค่าที่อยู่นอกช่วง 1-12
			Year: 2024,
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Month must be between 1 and 12"))
	})

	t.Run(`Month is valid`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,  // ค่าที่ถูกต้อง
			Year: 2024,
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

	t.Run(`Year is required`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,
			Year: 0, // ใช้ 0 เพื่อทดสอบว่าเป็นค่าที่ไม่ได้กำหนด
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Year is required"))
	})

	t.Run(`Year is out of range`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,
			Year: 999, // ค่าที่ไม่ใช่ตัวเลข 4 หลัก
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Year must be a 4 digit number"))
	})

	t.Run(`Year is valid`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,
			Year: 2024, // ค่าที่ถูกต้อง
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}

func TestRoomIDServiceCharge(t *testing.T) {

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


	t.Run(`RoomID is required`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 0,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,
			Year: 2024, 
		}
		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("RoomID is required"))
	})

	t.Run(`RoomID is valid`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,
			Year: 2024,
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

}

func TestServiceType(t *testing.T) {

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

	t.Run(`ServiceType is required`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 0,
			Room: room,
			ServiceType: "",
			Amount: 500.6,
			Month: 5,
			Year: 2024, 
		}
		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("ServiceType is required"))
	})

	t.Run(`ServiceType is valid`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,
			Year: 2024,
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

}

func TestAmount(t *testing.T) {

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

	t.Run(`Amount is required`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 0,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 0.0,
			Month: 5,
			Year: 2024, 
		}
		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("Amount is required"))
	})

	t.Run(`Amount is valid`, func(t *testing.T) {
		service := entity.ServiceCharge{
			RoomID: 1,
			Room: room,
			ServiceType: "Co-Space",
			Amount: 500.6,
			Month: 5,
			Year: 2024,
		}

		ok, err := govalidator.ValidateStruct(service)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

}


