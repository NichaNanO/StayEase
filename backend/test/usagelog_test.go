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

	employee := entity.Employee{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		GenderID:uint(1),
		PositionID:uint(1),
	}

	room := entity.Room{
		RoomName:   "7101",
			RoomRent:   2900,
			RoomLimit:  2,
			DateCreate: time.Now(),
			RoomTypeID: uint(1),
			PetAllowID: uint(1),
			EmployeeID: uint(1),
			Employee: employee,
	}

	t.Run(`RoomID is required`, func(t *testing.T) {
		usagelog := entity.UsageLog{
			RoomID:          0,
			Room: room,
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
			Room: room,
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

	employee := entity.Employee{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		GenderID:uint(1),
		PositionID:uint(1),
	}

	room := entity.Room{
		RoomName:   "7101",
			RoomRent:   2900,
			RoomLimit:  2,
			DateCreate: time.Now(),
			RoomTypeID: uint(1),
			PetAllowID: uint(1),
			EmployeeID: uint(1),
			Employee: employee,
	}

	t.Run("DateRecord is required", func(t *testing.T) {
		usage := entity.UsageLog{
			RoomID:          1,
			Room: room,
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
			Room: room,
			WaterUnit:       45,
			ElectricityUnit: 5,
			DateRecord:      time.Now(),
		}

		ok, err := govalidator.ValidateStruct(usage)
		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}
