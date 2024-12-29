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

	request := entity.Request{
		ItemName:"Thanawit",
		Quantity:1,
		Note:"I want this",
		DateRequested:time.Now(),
		TypeID: 1,
		StatusID: 1,
	}
	t.Run("all fields are valid", func(t *testing.T) {
		

		approval := entity.Approval{
			ApprovalDate: time.Now(),
			Notes:        "Approved by the dorm supervisor",
			RequestID:    1,
			Request: request,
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
		}

		ok, err := govalidator.ValidateStruct(approval)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("RequestID is invalid"))
	})
}
