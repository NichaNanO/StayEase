package unit

import (
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"github.com/sut67/team02/entity"
)

func TestBillStatusValidation (t *testing.T){
	g := NewGomegaWithT(t)

	t.Run("All fields are valid", func(t *testing.T){
		billstatus := entity.BillStatus{
			Status: "Success",
		}
			
		ok, err := govalidator.ValidateStruct(billstatus)
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

}

func TestStatus (t *testing.T){
	g := NewGomegaWithT(t)

	t.Run("Status is required" , func(t *testing.T) {
		billstatus := entity.BillStatus{
			Status : "",		
		}
		ok , err := govalidator.ValidateStruct(billstatus)
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Status is required"))
	})
}
