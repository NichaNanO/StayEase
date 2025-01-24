package unit

import (
	"testing"
	"time"

	"github.com/asaskevich/govalidator"
	"github.com/onsi/gomega"
	"github.com/sut67/team02/entity"
)

func TestPaymentValidation(t *testing.T) {
	g := gomega.NewGomegaWithT(t)

	t.Run("PaymentDate is required", func(t *testing.T) {
		payment := entity.Payment{
			PaymentDate: time.Time{}, // ไม่มีค่า
			AmountPaid:  1000,
			Slip:        "https://example.com/slip.png",
		}
	
		ok, err := govalidator.ValidateStruct(payment)
	
		g.Expect(ok).NotTo(gomega.BeTrue())
		g.Expect(err).To(gomega.HaveOccurred())
		g.Expect(err.Error()).To(gomega.ContainSubstring("PaymentDate is required"))
	})
	

	t.Run("AmountPaid is required", func(t *testing.T) {
		payment := entity.Payment{
			PaymentDate: time.Now(),
			AmountPaid:  0, // ไม่กำหนด AmountPaid
			Slip:        "https://example.com/slip.png",
		}

		ok, err := govalidator.ValidateStruct(payment)

		g.Expect(ok).NotTo(gomega.BeTrue())
		g.Expect(err).NotTo(gomega.BeNil())
		g.Expect(err.Error()).To(gomega.ContainSubstring("AmountPaid is required"))
	})

	t.Run("Slip is required", func(t *testing.T) {
		
		payment := entity.Payment{
			PaymentDate: time.Now(),
			AmountPaid:  1000,
			Slip:        "", // ไม่กำหนด Slip

		}

		ok, err := govalidator.ValidateStruct(payment)

		g.Expect(ok).NotTo(gomega.BeTrue())
		g.Expect(err).NotTo(gomega.BeNil())
		g.Expect(err.Error()).To(gomega.ContainSubstring("Slip is required"))
	})

	t.Run("Valid Payment", func(t *testing.T) {
		employee := entity.Employee{
			FirstName: "Thanawit",
			LastName: "Yanangam",
			PhoneNumber: "0123456789",
			NationalId: "1234567890123",
			Email: "Thanawit@stayease.com",
			Password: "12345",
			Profile: "longtext",
			GenderID: uint(1),
			PositionID: uint(1),
		}
	
		member := entity.Member{
			FirstName: "Thanawit",
			LastName: "Yanangam",
			PhoneNumber: "0123456789",
			NationalId: "1234567890123",
			Email: "Thanawit@stayease.com",
			Password: "12345",
			Profile: "longtext",
			EmployeeID: uint(1),
			Employee: employee,
			GenderID: uint(1),
			PositionID: uint(1),
		}
	
		bill := entity.Billing{
			BillDate: time.Now(),
			DueDate: time.Now().Add(24 * time.Hour),
			Total: 5000.00,
			InvoiceNumber: "INV0000000",
			BillStatus: entity.BillStatus{Status: "Paid"},
			BillStatusID: 1,
			Room: entity.Room{
				RoomName: "7101",
				RoomRent: 2900,
				RoomLimit: 2,
				DateCreate: time.Now(),
				RoomTypeID: uint(1),
				PetAllowID: uint(1),
				EmployeeID: uint(1),
				Employee: employee,
			},
			RoomID: 1,
			Member: member,
			MemberID: 1,
		}
	
		payment := entity.Payment{
			PaymentDate: time.Now(),
			AmountPaid: 1000,
			Slip: "https://example.com/slip.png",
			MemberID: 1,
			Member: member,
			EmployeeID: 1,
			Employee: employee,
			BillingID: 1,
			Billing: bill,
		}
	
		// Validate the primary fields of Payment first
		ok, err := govalidator.ValidateStruct(payment)
		if !ok {
			t.Logf("Validation failed: %v", err.Error()) // เพิ่ม Debug ข้อผิดพลาด
		}
		g.Expect(ok).To(gomega.BeTrue(), "Expected validation to pass, but it failed")
		g.Expect(err).To(gomega.BeNil())
	})
	
}
