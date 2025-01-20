package unit

import (
	
	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"github.com/sut67/team02/entity"
	"testing"
	"time"
)


func TestBillingValidation(t *testing.T) {
    g := NewGomegaWithT(t)

    employee := entity.Employee{
        FirstName:   "Thanawit",
        LastName:    "Yanangam",
        PhoneNumber: "0123456789",
        NationalId:  "1234567890123",
        Email:       "Thanawit@stayease.com",
        Password:    "12345",
        Profile:     "longtext",
        GenderID:    uint(1),
        PositionID:  uint(1),
    }
   

	t.Run(`BillDate is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 		time.Time{},
			DueDate:       time.Now().Add(24 * time.Hour),
			Total:         5000.00,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("BillDate is required"))
	})

	t.Run(`DueDate is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 	time.Now().Add(24 * time.Hour),
			DueDate:     time.Time{},  
			Total:         5000.00,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("DueDate is required"))
	})

	t.Run(`Total is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 	time.Now().Add(24 * time.Hour),
			DueDate:    time.Now(),  
			Total:         0,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Total is required"))
	})

	t.Run(`InvoiceNumber is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 	time.Now().Add(24 * time.Hour),
			DueDate:    time.Now(),  
			Total:         2000.00,
			InvoiceNumber: "",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("InvoiceNumber is required"))
	})

	t.Run(`Total is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 	time.Now().Add(24 * time.Hour),
			DueDate:    time.Now(),  
			Total:         0,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Total is required"))
	})

	t.Run(`RoomID is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 	time.Now().Add(24 * time.Hour),
			DueDate:    time.Now(),  
			Total:         2000.00,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			//RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("RoomID is required"))
	})

	t.Run(`MemberID is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 	time.Now().Add(24 * time.Hour),
			DueDate:    time.Now(),  
			Total:         2000.00,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		//MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("MemberID is required"))
	})

	t.Run(`BillStatusID is required`, func(t *testing.T) {
		bill := entity.Billing{
			BillDate: 	time.Now().Add(24 * time.Hour),
			DueDate:    time.Now(),  
			Total:         2000.00,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			//BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
		MemberID: 1,
	}

		ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("BillStatusID is required"))
	})



  
    t.Run(`All fields are valid`, func(t *testing.T) {

		bill := entity.Billing{
			BillDate: 		time.Now(),
			DueDate:       time.Now().Add(24 * time.Hour),
			Total:         5000.00,
			InvoiceNumber: "INV0000000",
			BillStatus:  entity.BillStatus{Status: "Paid" },
			BillStatusID: 1,
			Room:        entity.Room{
				RoomName:   "7101",
				RoomRent:   2900,
				RoomLimit:  2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee:   employee,
			},
			RoomID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
			MemberID: 1,
	}
	ok, err := govalidator.ValidateStruct(bill)
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
		
	
})
}
