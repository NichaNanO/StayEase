package unit

import (
	"github.com/sut67/team02/entity"
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestTypeValidation(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run("TypeName is required", func(t *testing.T) {
		typeEntity := entity.Type{
			TypeName: "", // Invalid TypeName (empty string)
		}

		ok, err := govalidator.ValidateStruct(typeEntity)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("TypeName is required"))
	})

	t.Run("Valid TypeName", func(t *testing.T) {
		typeEntity := entity.Type{
			TypeName: "Electronics", // Valid TypeName
		}

		ok, err := govalidator.ValidateStruct(typeEntity)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}
