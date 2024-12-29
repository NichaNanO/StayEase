package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestRoomIDUsageLog(t *testing.T) {

	g := NewGomegaWithT(t)

	t.Run(`RoomID is required`, func(t *testing.T) {
		usagelog := entity.UsageLog{
			RoomID:          0,
			WaterUnit:       45,
			ElectricityUnit: 5,
			DateRecord:      time.Now(),
		}

		ok, err := govalidator.ValidateStruct(usagelog)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(ContainSubstring("RoomID is required"))
	})

	t.Run(`RoomID is valid`, func(t *testing.T) {
		usagelog := entity.UsageLog{
			RoomID:          1,
			WaterUnit:       45,
			ElectricityUnit: 5,
			DateRecord:      time.Now(),
		}
		ok, err := govalidator.ValidateStruct(usagelog)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})

}

func TestDateRecord(t *testing.T) {
	g := NewGomegaWithT(t)

	t.Run("DateRecord is required", func(t *testing.T) {
		usage := entity.UsageLog{
			RoomID:          1,
			WaterUnit:       45,
			ElectricityUnit: 5,
			DateRecord:      time.Time{},
		}

		ok, err := govalidator.ValidateStruct(usage)
		g.Expect(ok).To(BeFalse())
		g.Expect(err).To(HaveLen(1))
		g.Expect(err.Error()).To(ContainSubstring("DateRecord is required"))
	})

	// กรณีที่กำหนดค่าให้ DateRecord (ควรผ่าน validation)
	t.Run("DateRecord is valid", func(t *testing.T) {
		usage := entity.UsageLog{
			RoomID:          1,
			WaterUnit:       45,
			ElectricityUnit: 5,
			DateRecord:      time.Now(),
		}

		ok, err := govalidator.ValidateStruct(usage)
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}
