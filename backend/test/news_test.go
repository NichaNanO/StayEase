package unit

import (
	"github.com/sut67/team02/entity"
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
)

func TestNewsInput(t *testing.T) {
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

	t.Run("all fields are valid", func(t *testing.T) {
		
		news := entity.News{
			Title:      "New1",
			Content:      "This is a new",
			Picture:          "Requesting for the dormitory",
			ReleaseDate: time.Now(),
			TagID:        1,
			EmployeeID: 2,
			Employee: employee,
			AudienceGroupID: 3,
		}

		ok, err := govalidator.ValidateStruct(news)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())
	})
}

func TestTitleInput(t *testing.T) {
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

	t.Run("Title are require", func(t *testing.T) {
		
		news := entity.News{
			Title:      "",
			Content:      "This is a new",
			Picture:          "Requesting for the dormitory",
			ReleaseDate: time.Now(),
			TagID:        1,
			EmployeeID: 2,
			Employee: employee,
			AudienceGroupID: 3,
		}

		ok, err := govalidator.ValidateStruct(news)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Title is required"))
	})

	t.Run("Title are invalid", func(t *testing.T) {
		
		news := entity.News{
			Title:      "ระบบ StayEase เป็นแพลตฟอร์มการจัดการอพาร์ตเมนต์ที่ออกแบบมาเพื่อช่วยให้ผู้พักอาศัยและผู้ดูแลสามารถจัดการงานต่าง ๆ ได้ง่ายขึ้น ไม่ว่าจะเป็นการจองพื้นที่ส่วนกลาง การแจ้งเตือนข่าวสาร การชำระค่าบริการ ติดตามสถานะการร้องขอ รวมถึงการบริหารพัสดุและรายการบริการต่าง ๆ ที่สามารถเข้าถึงได้ผ่านแอปพลิเคชันเดียว",
			Content:      "This is a new",
			Picture:          "Requesting for the dormitory",
			ReleaseDate: time.Now(),
			TagID:        1,
			EmployeeID: 2,
			Employee: employee,
			AudienceGroupID: 3,
		}

		ok, err := govalidator.ValidateStruct(news)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())
		g.Expect(err.Error()).To(Equal("Title must be between 1 and 100 characters"))
	})
}




