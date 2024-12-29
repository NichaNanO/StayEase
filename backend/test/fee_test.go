package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestEffectiveDate(t *testing.T) {

	g := NewGomegaWithT(t)

	t.Run(`EffectiveDate is required`, func(t *testing.T) {
		fee := entity.Fee{
			FeeType:       "Service",
			FeeRate:       10.5,
			EffectiveDate: time.Time{}, 
		}

		ok, err := govalidator.ValidateStruct(fee)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("EffectiveDate is required"))
	})

	t.Run(`EffectiveDate is valid`, func(t *testing.T) {
		effectiveDate, _ := time.Parse("2006-01-02", "2024-01-01")
		fee := entity.Fee{
			FeeType:       "Service",
			FeeRate:       10.5,
			EffectiveDate: effectiveDate,
		}

		ok, err := govalidator.ValidateStruct(fee)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

	t.Run(`EffectiveDate pattern is not true`, func(t *testing.T) {
		fee := entity.Fee{
			FeeType:       "Service",
			FeeRate:       10.5,
			EffectiveDate: time.Time{},
		}

		ok, err := govalidator.ValidateStruct(fee)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("EffectiveDate is required"))
	})
}

func TestFeeRate(t *testing.T) {

	g := NewGomegaWithT(t)
	
	t.Run(`FeeRate is required`, func(t *testing.T) {
		fee := entity.Fee{
			FeeType:       "Service",
			FeeRate:       0,
			EffectiveDate: time.Time{}, 
		}

		ok, err := govalidator.ValidateStruct(fee)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("FeeRate is required"))
	})

	t.Run(`FeeRate is valid`, func(t *testing.T) {
		effectiveDate, _ := time.Parse("2006-01-02", "2024-01-01")
		fee := entity.Fee{
			FeeType:       "Service",
			FeeRate:       10.5,
			EffectiveDate: effectiveDate,
		}

		ok, err := govalidator.ValidateStruct(fee)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}

func TestFeeType(t *testing.T) {

	g := NewGomegaWithT(t)
	
	t.Run(`FeeRate is required`, func(t *testing.T) {
		fee := entity.Fee{
			FeeType:       "",
			FeeRate:       0,
			EffectiveDate: time.Time{}, 
		}

		ok, err := govalidator.ValidateStruct(fee)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("FeeType is required"))
	})

	t.Run(`FeeType is valid`, func(t *testing.T) {
		effectiveDate, _ := time.Parse("2006-01-02", "2024-01-01")
		fee := entity.Fee{
			FeeType:       "Service",
			FeeRate:       10.5,
			EffectiveDate: effectiveDate,
		}

		ok, err := govalidator.ValidateStruct(fee)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}

