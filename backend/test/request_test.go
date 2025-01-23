package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestRequestInput(t *testing.T) {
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

	t.Run("all fields are valid", func(t *testing.T) {
		
		request := entity.Request{
			ItemName:      "Dish",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			EmployeeID:    2,
			Employee: 	employee,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

	t.Run("ItemName is required", func(t *testing.T) {

		request := entity.Request{
			ItemName:      "", // Invalid ItemName
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			EmployeeID:    2,
			Employee: 	employee,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("ItemName is required"))
	})

	t.Run("Quantity is required", func(t *testing.T) {

		request := entity.Request{
			ItemName:      "Dish",
			Quantity:      0, // Invalid Quantity (0)
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			EmployeeID:    2,
			Employee: 	employee,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Quantity is required"))
	})

	t.Run("DateRequested is required", func(t *testing.T) {
		request := entity.Request{
			ItemName:      "Dish",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Time{}, // Invalid DateRequested (zero time)
			TypeID:        1,
			EmployeeID:    2,
			Employee: 	employee,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("DateRequested is required"))
	})

	t.Run("TypeID is required", func(t *testing.T) {

		request := entity.Request{
			ItemName:      "Dish",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        0, // Invalid TypeID (0)
			EmployeeID:    2,
			Employee: 	employee,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("TypeID is required"))
	})

	t.Run("StatusID is required", func(t *testing.T) {

		request := entity.Request{
			ItemName:      "Dish",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			EmployeeID:    2,
			Employee: 	employee,
			StatusID:      0, // Invalid StatusID (0)
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("StatusID is required"))
	})
}

func TestItemName(t *testing.T) {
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

	t.Run("item name invalid", func(t *testing.T) {
		
		request := entity.Request{
			ItemName:      "itemnameeeeeeeeeeeeeeeeee",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			EmployeeID:    2,
			Employee: employee,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("ItemName must be between 1 and 20 characters"))
	})
}


