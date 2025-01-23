package unit

import (
	"github.com/sut67/team02/entity"
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestTagInput(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run("all fields are valid", func(t *testing.T) {
		
		tag := entity.Tag{
			TagName: "Tag1",
		}

		ok, err := govalidator.ValidateStruct(tag)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

	t.Run("Tag are require", func(t *testing.T) {
		
		tag := entity.Tag{
			TagName: "",
		}

		ok, err := govalidator.ValidateStruct(tag)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("TagName is required"))
	})
}



