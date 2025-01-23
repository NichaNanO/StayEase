package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestApprovalInput(t *testing.T) {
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
	
	request := entity.Request{
		ItemName:"Thanawit",
		Quantity:1,
		Note:"I want this",
		DateRequested:time.Now(),
		TypeID: 1,
		StatusID: 1,
		EmployeeID: 1,
		Employee: employee,
	}

	t.Run("all fields are valid", func(t *testing.T) {
		

		approval := entity.Approval{
			ApprovalDate: time.Now(),
			Notes:        "Approved by the dorm supervisor",
			RequestID:    1,
			Request: request,
			EmployeeID: 1,
			Employee: employee,
		}

		ok, err := govalidator.ValidateStruct(approval)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})


	t.Run("ApprovalDate is required", func(t *testing.T) {
		approval := entity.Approval{
			ApprovalDate: time.Time{}, // Invalid ApprovalDate (zero time)
			Notes:        "Approved by the dorm supervisor",
			RequestID:    1,
			Request: request,
			EmployeeID: 1,
			Employee: employee,
		}

		ok, err := govalidator.ValidateStruct(approval)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("ApprovalDate is required"))
	})

	t.Run("Notes is required", func(t *testing.T) {

		approval := entity.Approval{
			ApprovalDate: time.Now(),
			Notes:        "", // Invalid Notes (empty)
			RequestID:    1,
			Request: request,
			EmployeeID: 1,
			Employee: employee,
		}

		ok, err := govalidator.ValidateStruct(approval)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Notes is required"))
	})

	t.Run("RequestID is required", func(t *testing.T) {

		approval := entity.Approval{
			ApprovalDate: time.Now(),
			Notes:        "Approved by the dorm supervisor",
			RequestID:    0, // Invalid RequestID (0)
			Request: request,
			EmployeeID: 1,
			Employee: employee,
		}

		ok, err := govalidator.ValidateStruct(approval)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("RequestID is invalid"))
	})
}
