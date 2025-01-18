package unit

import (
	//"fmt"
	"time"
	"github.com/sut67/team02/entity"
	"testing"

	"github.com/asaskevich/govalidator"
	. `github.com/onsi/gomega`
)

func TestDescriptionWork(t *testing.T) {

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
	member := entity.Member{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		EmployeeID:uint(1),
		Employee: employee,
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
	t.Run(`Description is required`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "", //ผิดตรงนี้
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)
		
		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("Description is required"))
	})

	t.Run(`Description is valid`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestStartDate(t *testing.T) {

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
	member := entity.Member{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		EmployeeID:uint(1),
		Employee: employee,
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

	t.Run(`StartDate is required`, func(t *testing.T) {
		//StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง12143", 
			StartDate: 		time.Time{}, //ผิดตรงนี้ 
			FinishDate:     &FinishDate,     //time.Now()
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("StartDate is required"))
	})

	t.Run(`StartDate is valid`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestWorkExpenses(t *testing.T) {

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
	member := entity.Member{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		EmployeeID:uint(1),
		Employee: employee,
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
	t.Run(`WorkExpenses must be a positive number`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง 12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               -1,//ผิดตรงนี้
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("WorkExpenses must be a positive number"))
	})

	t.Run(`WorkExpenses is valid`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestMemberIDWork(t *testing.T) {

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
	member := entity.Member{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		EmployeeID:uint(1),
		Employee: employee,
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
	t.Run(`MemberID is required`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง 12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             0,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("MemberID is required"))
	})

	t.Run(`MemberID is valid`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestTaskStatusID(t *testing.T) {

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
	member := entity.Member{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		EmployeeID:uint(1),
		Employee: employee,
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
	t.Run(`TaskStatusID is required`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง 12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      0,//ผิดตรงนี้
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("TaskStatusID is required"))
	})

	t.Run(`TaskStatusID is valid`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}

func TestServiceTypeID(t *testing.T) {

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
	member := entity.Member{
		FirstName:"Thanawit",
		LastName:"Yanangam",
		PhoneNumber:"0123456789",		
		NationalId:"1234567890123",
		Email:"Thanawit@stayease.com",
		Password:"12345",
		Profile:"longtext",
		EmployeeID:uint(1),
		Employee: employee,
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
	t.Run(`ServiceTypeID is required`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง 12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     0,//ผิดตรงนี้
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).NotTo(BeTrue())
		g.Expect(err).NotTo(BeNil())

		g.Expect(err.Error()).To(Equal("ServiceTypeID is required"))
	})

	t.Run(`ServiceTypeID is valid`, func(t *testing.T) {
		StartDate, _ := time.Parse(time.RFC3339, "2024-11-30T17:00:00Z")
		FinishDate, _ := time.Parse(time.RFC3339, "2024-12-27T17:00:00Z")

		// สร้างตัวอย่าง entity.Parcel
		parcel := entity.Work{
			Description:          "ห้อง12143", 
			StartDate: 		StartDate, 
			FinishDate:     &FinishDate,     
			WorkExpenses:               12.50,
			ServiceTypeID:     2,
			TaskStatusID:      1,
			EmployeeID:           1,
			Employee: 		employee,
			MemberID:             1,
			Member: 		member,
			RoomID:          1,
			Room: room,
		}

		ok, err := govalidator.ValidateStruct(parcel)

		g.Expect(ok).To(BeTrue())
		g.Expect(err).To(BeNil())

	})
}