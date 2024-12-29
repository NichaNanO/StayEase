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

	t.Run("all fields are valid", func(t *testing.T) {
		
		request := entity.Request{
			ItemName:      "Dish Soap",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			// EmployeeID:    2,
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
			// EmployeeID:    2,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("ItemName is required"))
	})

	t.Run("Quantity is required", func(t *testing.T) {

		request := entity.Request{
			ItemName:      "Dish Soap",
			Quantity:      0, // Invalid Quantity (0)
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			// EmployeeID:    2,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Quantity is required"))
	})

	t.Run("DateRequested is required", func(t *testing.T) {
		request := entity.Request{
			ItemName:      "Dish Soap",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Time{}, // Invalid DateRequested (zero time)
			TypeID:        1,
			// EmployeeID:    2,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("DateRequested is required"))
	})

	t.Run("TypeID is required", func(t *testing.T) {

		request := entity.Request{
			ItemName:      "Dish Soap",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        0, // Invalid TypeID (0)
			// EmployeeID:    2,
			StatusID:      3,
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("TypeID is required"))
	})

	// t.Run("EmployeeID is required", func(t *testing.T) {
	// 	dateRequested, err := time.Parse("2006-01-02 15:04:05.999-07:00", "2024-12-24 16:25:40.708+00:00")
	// 	if err != nil {
	// 		t.Fatalf("Failed to parse date requested: %v", err)
	// 	}

	// 	request := item_request.Request{
	// 		ItemName:      "Dish Soap",
	// 		Quantity:      5,
	// 		Note:          "Requesting for the dormitory",
	// 		DateRequested: dateRequested,
	// 		TypeID:        1,
	// 		// EmployeeID:    0, // Invalid EmployeeID (0)
	// 		StatusID:      3,
	// 	}

	// 	ok, err := govalidator.ValidateStruct(request)

	// 	g.Expect(ok).NotTo(BeTrue())
	// 	g.Expect(err).NotTo(BeNil())
	// 	g.Expect(err.Error()).To(Equal("EmployeeID is required"))
	// })

	t.Run("StatusID is required", func(t *testing.T) {

		request := entity.Request{
			ItemName:      "Dish Soap",
			Quantity:      5,
			Note:          "Requesting for the dormitory",
			DateRequested: time.Now(),
			TypeID:        1,
			// EmployeeID:    2,
			StatusID:      0, // Invalid StatusID (0)
		}

		ok, err := govalidator.ValidateStruct(request)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("StatusID is required"))
	})
}
