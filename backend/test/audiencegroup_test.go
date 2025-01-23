package unit

import (
	"github.com/sut67/team02/entity"
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestAudienceInput(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run("all fields are valid", func(t *testing.T) {
		
		audience := entity.Audiencegroup{
			AudiencegroupName: "audience1",
		}

		ok, err := govalidator.ValidateStruct(audience)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

	t.Run("Audience Group are require", func(t *testing.T) {
		
		audience := entity.Audiencegroup{
			AudiencegroupName: "",
		}

		ok, err := govalidator.ValidateStruct(audience)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("AudiencegroupName is required"))
	})
}



