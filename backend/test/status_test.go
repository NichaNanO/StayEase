package unit

import (
	"github.com/sut67/team02/entity"
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestStatusValidation(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run("Status is required", func(t *testing.T) {
		status := entity.Status{
			Status: "", // Invalid Status (empty string)
		}

		ok, err := govalidator.ValidateStruct(status)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Status is required"))
	})

	t.Run("Valid Status", func(t *testing.T) {
		status := entity.Status{
			Status: "Active", // Valid Status
		}

		ok, err := govalidator.ValidateStruct(status)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}
