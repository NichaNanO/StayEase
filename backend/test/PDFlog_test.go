package unit

import (
	"github.com/asaskevich/govalidator"
	. "github.com/onsi/gomega"
	"github.com/sut67/team02/entity"
	"testing"
	"time"
)

func TestValidateLog(t *testing.T){
	g := NewGomegaWithT(t)

	employee := entity.Employee{
        FirstName:   "Thanawit",
        LastName:    "Yanangam",
        PhoneNumber: "0123456789",
        NationalId:  "1234567890123",
        Email:       "Thanawit@stayease.com",
        Password:    "12345",
        Profile:     "longtext",
        GenderID:    uint(1),
        PositionID:  uint(1),
    }
   

	t.Run(`BillingID is required`, func(t *testing.T) {
		log := entity.PDFLog{
			//BillingID: 0,
			Billing : entity.Billing{
				BillDate: 		time.Now(),
				DueDate:       time.Now().Add(24 * time.Hour),
				Total:         5000.00,
				InvoiceNumber: "INV0000000",
				BillStatus:  entity.BillStatus{Status: "Paid" },
				BillStatusID: 1,
				Room:        entity.Room{
					RoomName:   "7101",
					RoomRent:   2900,
					RoomLimit:  2,
					DateCreate: time.Now(),
					RoomTypeID: uint(1),
					PetAllowID: uint(1),
					EmployeeID: uint(1),
					Employee:   employee,
				},
				RoomID: 1,
				Member:        entity.Member{
					FirstName:   "Thanawit",
					LastName:    "Yanangam",
					PhoneNumber: "0123456789",
					NationalId:  "1234567890123",
					Email:       "Thanawit@stayease.com",
					Password:    "12345",
					Profile:     "longtext",
					EmployeeID:  uint(1),
					Employee:    employee,
					GenderID:    uint(1),
					PositionID:  uint(1),
				},
				MemberID: 1,
			},
			CreatedAt: time.Now(),
			PDFStatus:  entity.PDFStatus{Status: "Success" },
			PDFStatusID: 1,
			Member:        entity.Member{
				FirstName:   "Thanawit",
				LastName:    "Yanangam",
				PhoneNumber: "0123456789",
				NationalId:  "1234567890123",
				Email:       "Thanawit@stayease.com",
				Password:    "12345",
				Profile:     "longtext",
				EmployeeID:  uint(1),
				Employee:    employee,
				GenderID:    uint(1),
				PositionID:  uint(1),
			},
			MemberID: 1,
		}

			ok, err := govalidator.ValidateStruct(log)

			g.Expect(ok).NotTo(BeTrue())
			g.Expect(err).NotTo(BeNil())
			g.Expect(err.Error()).To(ContainSubstring("BillingID is required"))
		})

		t.Run(`PDFStatusID is required`, func(t *testing.T) {
			log := entity.PDFLog{
				BillingID: 1,
				Billing : entity.Billing{
					BillDate: 		time.Now(),
					DueDate:       time.Now().Add(24 * time.Hour),
					Total:         5000.00,
					InvoiceNumber: "INV0000000",
					BillStatus:  entity.BillStatus{Status: "Paid" },
					BillStatusID: 1,
					Room:        entity.Room{
						RoomName:   "7101",
						RoomRent:   2900,
						RoomLimit:  2,
						DateCreate: time.Now(),
						RoomTypeID: uint(1),
						PetAllowID: uint(1),
						EmployeeID: uint(1),
						Employee:   employee,
					},
					RoomID: 1,
					Member:        entity.Member{
						FirstName:   "Thanawit",
						LastName:    "Yanangam",
						PhoneNumber: "0123456789",
						NationalId:  "1234567890123",
						Email:       "Thanawit@stayease.com",
						Password:    "12345",
						Profile:     "longtext",
						EmployeeID:  uint(1),
						Employee:    employee,
						GenderID:    uint(1),
						PositionID:  uint(1),
					},
					MemberID: 1,
				},
				CreatedAt: time.Now(),
				PDFStatus:  entity.PDFStatus{Status: "Success" },
				//PDFStatusID: 1,
				Member:        entity.Member{
					FirstName:   "Thanawit",
					LastName:    "Yanangam",
					PhoneNumber: "0123456789",
					NationalId:  "1234567890123",
					Email:       "Thanawit@stayease.com",
					Password:    "12345",
					Profile:     "longtext",
					EmployeeID:  uint(1),
					Employee:    employee,
					GenderID:    uint(1),
					PositionID:  uint(1),
				},
				MemberID: 1,
			}
	
				ok, err := govalidator.ValidateStruct(log)
	
				g.Expect(ok).NotTo(BeTrue())
				g.Expect(err).NotTo(BeNil())
				g.Expect(err.Error()).To(ContainSubstring("PDFStatusID is required"))
		})

		t.Run(`MemberID is required`, func(t *testing.T) {
			log := entity.PDFLog{
				BillingID: 1,
				Billing : entity.Billing{
					BillDate: 		time.Now(),
					DueDate:       time.Now().Add(24 * time.Hour),
					Total:         5000.00,
					InvoiceNumber: "INV0000000",
					BillStatus:  entity.BillStatus{Status: "Paid" },
					BillStatusID: 1,
					Room:        entity.Room{
						RoomName:   "7101",
						RoomRent:   2900,
						RoomLimit:  2,
						DateCreate: time.Now(),
						RoomTypeID: uint(1),
						PetAllowID: uint(1),
						EmployeeID: uint(1),
						Employee:   employee,
					},
					RoomID: 1,
				Member:        entity.Member{
						FirstName:   "Thanawit",
						LastName:    "Yanangam",
						PhoneNumber: "0123456789",
						NationalId:  "1234567890123",
						Email:       "Thanawit@stayease.com",
						Password:    "12345",
						Profile:     "longtext",
						EmployeeID:  uint(1),
						Employee:    employee,
						GenderID:    uint(1),
						PositionID:  uint(1),
					},
					//MemberID: 1,
				},
				CreatedAt: time.Now(),
				PDFStatus:  entity.PDFStatus{Status: "Success" },
				PDFStatusID: 1,
				Member:        entity.Member{
					FirstName:   "Thanawit",
					LastName:    "Yanangam",
					PhoneNumber: "0123456789",
					NationalId:  "1234567890123",
					Email:       "Thanawit@stayease.com",
					Password:    "12345",
					Profile:     "longtext",
					EmployeeID:  uint(1),
					Employee:    employee,
					GenderID:    uint(1),
					PositionID:  uint(1),
				},
				//MemberID: 1,
			}
	
				ok, err := govalidator.ValidateStruct(log)
	
				g.Expect(ok).NotTo(BeTrue())
				g.Expect(err).NotTo(BeNil())
				g.Expect(err.Error()).To(ContainSubstring("MemberID is required"))
		})


		t.Run(`CreatedAt is required`, func(t *testing.T) {
			log := entity.PDFLog{
				BillingID: 1,
				Billing : entity.Billing{
					BillDate: 		time.Now(),
					DueDate:       time.Now().Add(24 * time.Hour),
					Total:         5000.00,
					InvoiceNumber: "INV0000000",
					BillStatus:  entity.BillStatus{Status: "Paid" },
					BillStatusID: 1,
					Room:        entity.Room{
						RoomName:   "7101",
						RoomRent:   2900,
						RoomLimit:  2,
						DateCreate: time.Now(),
						RoomTypeID: uint(1),
						PetAllowID: uint(1),
						EmployeeID: uint(1),
						Employee:   employee,
					},
					RoomID: 1,
				Member:        entity.Member{
						FirstName:   "Thanawit",
						LastName:    "Yanangam",
						PhoneNumber: "0123456789",
						NationalId:  "1234567890123",
						Email:       "Thanawit@stayease.com",
						Password:    "12345",
						Profile:     "longtext",
						EmployeeID:  uint(1),
						Employee:    employee,
						GenderID:    uint(1),
						PositionID:  uint(1),
					},
					MemberID: 1,
				},
				CreatedAt: time.Time{},
				PDFStatus:  entity.PDFStatus{Status: "Success" },
				PDFStatusID: 1,
				Member:        entity.Member{
					FirstName:   "Thanawit",
					LastName:    "Yanangam",
					PhoneNumber: "0123456789",
					NationalId:  "1234567890123",
					Email:       "Thanawit@stayease.com",
					Password:    "12345",
					Profile:     "longtext",
					EmployeeID:  uint(1),
					Employee:    employee,
					GenderID:    uint(1),
					PositionID:  uint(1),
				},
				MemberID: 1,
			}
	
				ok, err := govalidator.ValidateStruct(log)
	
				g.Expect(ok).NotTo(BeTrue())
				g.Expect(err).NotTo(BeNil())
				g.Expect(err.Error()).To(ContainSubstring("CreatedAt is required"))
		})

		t.Run(`All Flieds are Valid`, func(t *testing.T) {
			log := entity.PDFLog{
				BillingID: 1,
				Billing : entity.Billing{
					BillDate: 		time.Now(),
					DueDate:       time.Now().Add(24 * time.Hour),
					Total:         5000.00,
					InvoiceNumber: "INV0000000",
					BillStatus:  entity.BillStatus{Status: "Paid" },
					BillStatusID: 1,
					Room:        entity.Room{
						RoomName:   "7101",
						RoomRent:   2900,
						RoomLimit:  2,
						DateCreate: time.Now(),
						RoomTypeID: uint(1),
						PetAllowID: uint(1),
						EmployeeID: uint(1),
						Employee:   employee,
					},
					RoomID: 1,
				Member:        entity.Member{
						FirstName:   "Thanawit",
						LastName:    "Yanangam",
						PhoneNumber: "0123456789",
						NationalId:  "1234567890123",
						Email:       "Thanawit@stayease.com",
						Password:    "12345",
						Profile:     "longtext",
						EmployeeID:  uint(1),
						Employee:    employee,
						GenderID:    uint(1),
						PositionID:  uint(1),
					},
					MemberID: 1,
				},
				CreatedAt: time.Now(),
				PDFStatus:  entity.PDFStatus{Status: "Success" },
				PDFStatusID: 1,
				Member:        entity.Member{
					FirstName:   "Thanawit",
					LastName:    "Yanangam",
					PhoneNumber: "0123456789",
					NationalId:  "1234567890123",
					Email:       "Thanawit@stayease.com",
					Password:    "12345",
					Profile:     "longtext",
					EmployeeID:  uint(1),
					Employee:    employee,
					GenderID:    uint(1),
					PositionID:  uint(1),
				},
				MemberID: 1,
			}
	
				ok, err := govalidator.ValidateStruct(log)
	
				g.Expect(ok).To(BeTrue())
				g.Expect(err).To(BeNil())
		})

}