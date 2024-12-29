package unit

import (
	"github.com/sut67/team02/entity"
	"testing"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestContractTypeValidation(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run(`ContractName is required`, func(t *testing.T) {
		contractType := entity.ContractType{
			ContractName:   "",
			MonthlyRent:    5000,
			DurationMonths: 12,
		}

		ok, err := govalidator.ValidateStruct(contractType)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("ContractName is required"))
	})

	t.Run(`MonthlyRent is required`, func(t *testing.T) {
		contractType := entity.ContractType{
			ContractName:   "Standard Contract",
			MonthlyRent:    0,
			DurationMonths: 12,
		}

		ok, err := govalidator.ValidateStruct(contractType)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("MonthlyRent is required"))
	})

	t.Run(`MonthlyRent must be between 1 and 100000`, func(t *testing.T) {
		contractType := entity.ContractType{
			ContractName:   "Standard Contract",
			MonthlyRent:    200000,
			DurationMonths: 12,
		}

		ok, err := govalidator.ValidateStruct(contractType)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("MonthlyRent must be between 1 and 100000"))
	})

	t.Run(`DurationMonths is required`, func(t *testing.T) {
		contractType := entity.ContractType{
			ContractName:   "Standard Contract",
			MonthlyRent:    5000,
			DurationMonths: 0,
		}

		ok, err := govalidator.ValidateStruct(contractType)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("DurationMonths is required"))
	})

	t.Run(`DurationMonths must be between 1 and 120`, func(t *testing.T) {
		contractType := entity.ContractType{
			ContractName:   "Standard Contract",
			MonthlyRent:    5000,
			DurationMonths: 150,
		}

		ok, err := govalidator.ValidateStruct(contractType)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("DurationMonths must be between 1 and 120"))
	})

	t.Run(`Valid ContractType`, func(t *testing.T) {
		contractType := entity.ContractType{
			ContractName:   "Standard Contract",
			MonthlyRent:    5000,
			DurationMonths: 12,
		}

		ok, err := govalidator.ValidateStruct(contractType)

		if !ok {
			t.Logf("Validation failed: %v", err.Error()) // เพิ่ม Debug ข้อผิดพลาด
		}

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}
