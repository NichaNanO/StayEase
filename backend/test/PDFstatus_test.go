package unit

import (

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"testing"
	"github.com/sut67/team02/entity"
)

func TestStatusValidate(t *testing.T){
	g := NewGomegaWithT(t)

	t.Run("All fileds are valid", func(t *testing.T){
		pdfstatus := entity.PDFStatus{
			Status: "Success",
		}

		ok , err := govalidator.ValidateStruct(pdfstatus)
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestStatusPDF(t *testing.T){
	g := NewGomegaWithT(t)

	t.Run("Status isrequired", func (t *testing.T){
		pdfstatus := entity.PDFStatus{
			Status: "",
		}

		ok , err := govalidator.ValidateStruct(pdfstatus)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Status is required"))
	})
}