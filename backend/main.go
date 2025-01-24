package main

import (
	"net/http"
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/controller"
	"github.com/sut67/team02/middlewares"
	"github.com/gin-gonic/gin"
)

// const PORT = "8000"

func main() {
   // open connection database
    config.ConnectionDB()

   // Generate databases
    config.SetupDatabase()

    r := gin.Default()
    r.Use(CORSMiddleware())

    r.Static("/uploads", "./uploads")

   // Auth Route
    r.POST("/signIn", controller.SignIn)

    router := r.Group("/")
    {   
        router.Use(middlewares.Authorizes())

        // Employee Route
        r.POST("/employee", controller.CreateEmployee)
        r.GET("/employees", controller.GetEmployees)
        r.GET("/employee/:id", controller.GetEmployeeByID)
        r.PATCH("/employee/:id", controller.UpdateEmployee)
        r.DELETE("/employee/:id", controller.DeleteEmployee)
        r.PATCH("/employee/:id/changePasswordEmployee", controller.ChangePasswordEmployee)
        r.PATCH("/employee/:id/resetPasswordEmployee", controller.EmergencyPasswordResetEmployee)
        r.POST("/checkEmail/:email", controller.CheckEmail)
        r.POST("/checkPhone/:phoneNumber", controller.CheckPhone)
        r.POST("/checkNationalID/:nationalID", controller.CheckNationalID)

        // Member Route
        r.POST("/member", controller.CreateMember)
        r.GET("/members", controller.GetMembers)
        r.GET("/member/:id", controller.GetMemberByID)
        r.PATCH("/member/:id", controller.UpdateMember)
        r.DELETE("/member/:id", controller.DeleteMember)
        r.PATCH("/member/:id/chanagePasswordMember", controller.ChangePasswordMember)
        r.PATCH("/member/:id/resetPasswordMember", controller.EmergencyPasswordResetMember)

        //Room Routes
        r.POST("/room", controller.CreateRoom)
        r.PATCH("/room/:id", controller.UpdateRoom)
        r.DELETE("/room/:id", controller.DeleteRoom)
        r.GET("/room/:id", controller.GetRoomByID)
        r.GET("/rooms", controller.GetRooms)
        r.POST("/checkRoomName/:roomName", controller.CheckRoomName)
        r.GET("/roomtypes", controller.GetRoomTypes) //RoomType
        r.GET("/petallows", controller.GetPetAllows) //PetAllow

        // Facility Routes
        r.POST("/facility", controller.CreateFacility)
        r.PATCH("/facility/:id", controller.UpdateFacility)
        r.DELETE("/facility/:id", controller.DeleteFacility)
        r.GET("/facility/:id", controller.GetFacilityByID)
        r.GET("/facilitys", controller.GetFacilitys)
        r.GET("/facilityOpen", controller.GetFacilityOpen)
        r.POST("/checkFacilityName/:facilityName", controller.CheckFacilityName)
        r.GET("/facilitystatus", controller.GetFacilityStatus)
        r.GET("/facilitytype", controller.GetFacilityTypes)

        // Booking Routes
        r.POST("/booking", controller.CreateBooking)
        r.DELETE("/booking/:id", controller.DeleteBookingByID)
        r.DELETE("/bookings/:id", controller.DeleteBookingsByFacilityID)
        r.GET("/booking/:id", controller.GetBookingByID)
        r.GET("/bookingsFacility/:id", controller.GetBookingFacilityByID)
        r.GET("/memberBooking/:id", controller.GetMemberBookingByID)
        r.GET("/bookingMembers/:id", controller.GetBookingMemberbyID)
        r.PUT("/checkBooking", controller.CheckBooking)

        // Gender Routes
        r.GET("/genders", controller.GetGenders)

        // Position Routes
        r.GET("/positions", controller.GetPositions)
        r.GET("/positionEmployee", controller.GetPositionEmployee)

        //Parcel Routes
        r.POST("/parcel", controller.CreateParcel)
        r.GET("/parcels", controller.GetParcels)
        r.GET("/parcel/:id", controller.GetParcelByID)
        r.PATCH("/parcel/:id", controller.UpdateParcel)
        r.PATCH("/pickup/:id", controller.PickupParcel)
        r.DELETE("/parcel/:id", controller.DeleteParcel)
        
        //GetItemStatus Routes
        r.GET("/getItemStatus", controller.ListgetItemStatus)
        //IdentifyStatus Routes
        r.GET("/identifyStatus", controller.ListIdentifyStatus)

        //Work Routes
        r.POST("/work", controller.CreateWork)
        r.GET("/works", controller.GetWorks)
        r.GET("/work/:id", controller.GetWorkByID)
        r.PATCH("/assignedWork/:id", controller.AssignedWork)
        r.PATCH("/completedWork/:id", controller.CompletedWork)
        r.DELETE("/work/:id", controller.DeleteWork)
        
        ///serviceType Routes
        r.GET("/serviceType", controller.ListServiceType)
        ///taskStatus Routes
        r.GET("/taskStatus", controller.ListTaskStatus)

        //ระบบเบิกของ
        r.GET("/approvals", controller.GetAllApprovals)
        r.GET("/approval/:id", controller.GetApprovalByID)
        r.POST("/approval", controller.CreateApproval)
        r.PUT("/approval/:id", controller.UpdateApproval)
        r.DELETE("/approval/:id", controller.DeleteApproval)

        r.POST("/request", controller.CreateRequest)
        r.PUT("/request/:id", controller.UpdateRequest)
        r.DELETE("/request/:id", controller.DeleteRequest)

        r.GET("/requests", controller.GetAllRequests)
        r.GET("/requests/deleted", controller.GetAllDeletedRequests)
        r.GET("/request/:id", controller.GetRequestByID)
        r.GET("/request/:id/deleted", controller.GetDeletedRequestByID)

        r.GET("/statuses", controller.GetAllStatuses)
        r.GET("/status/:id", controller.GetStatusByID)
        
        r.GET("/types", controller.GetAllTypes)
        r.GET("/type/:id", controller.GetTypeByID)

        //ระบบแจ้งข่าวสาร
        // เส้นทาง API สำหรับการจัดการ Tags (News Types)
        r.GET("/tags", controller.GetAllTags)       // ดึงข้อมูลทั้งหมดของ Tag
        r.GET("/tag/:id", controller.GetTagByID)    // ดึงข้อมูล Tag ตาม ID
        r.POST("/tag", controller.CreateTag)        // สร้าง Tag
        r.PUT("/tag/:id", controller.UpdateTag)     // อัพเดต Tag ตาม ID
        r.DELETE("/tag/:id", controller.DeleteTag)  // ลบ Tag ตาม ID

        // เส้นทาง API สำหรับการจัดการ News
        r.GET("/news", controller.GetAllNews)       // ดึงข้อมูลทั้งหมดของ News
        r.GET("/news/:id", controller.GetNewsByID)  // ดึงข้อมูล News ตาม ID
        r.POST("/news", controller.CreateNews)      // สร้าง News
        r.PUT("/news/:id", controller.UpdateNews)   // อัพเดต News ตาม ID
        r.DELETE("/news/:id", controller.DeleteNews)// ลบ News ตาม ID

        // เส้นทาง API สำหรับการจัดการ AudienceGroup
        r.GET("/audiencegroups", controller.GetAllAudienceGroups)    // ดึงข้อมูลทั้งหมดของ AudienceGroup
        r.GET("/audiencegroup/:id", controller.GetAudienceGroupByID) // ดึงข้อมูล AudienceGroup ตาม ID
        r.POST("/audiencegroup", controller.CreateAudienceGroup)     // สร้าง AudienceGroup
        r.PUT("/audiencegroup/:id", controller.UpdateAudienceGroup)  // อัพเดต AudienceGroup ตาม ID
        r.DELETE("/audiencegroup/:id", controller.DeleteAudienceGroup) // ลบ AudienceGroup ตาม ID

        router.GET("/contracts", controller.GetContracts)
		router.GET("/contract/:id", controller.GetContractByID)
		router.POST("/contract", controller.CreateContract)
		router.PATCH("/contract/:id", controller.UpdateContract)
		router.DELETE("/contract/:id", controller.DeleteContract)

        

        router.GET("/contracttype", controller.GetContractTypes)
		// main.go หรือไฟล์ที่ใช้ตั้งค่า router
        r.Static("/upload", "./upload")
		//router.Static("/uploads", "./uploads/contracts""./uploads/contracts")
		router.PUT("/room/:id", controller.UpdateRoomType)
		router.PUT("/contract/:id/status", controller.ChangeContractStatus)

        //ระบบคำนวณค่าใช้จ่ายหอพัก
        r.GET("/fees", controller.GetFees)
		r.POST("/fees", controller.CreateFee)
		r.GET("/fees/:id", controller.GetFeeByID)
		r.PUT("/fees/:id", controller.UpdateFee)
		r.DELETE("/fees/:id", controller.DeleteFee)

		r.GET("/usagelog", controller.GetUsageLog)
		r.PUT("/usagelog/rooms/:RoomID", controller.UpdateUsageLog)

		r.GET("/usages", controller.GetUsages)
		r.GET("/usages/byyearmonth", controller.GetUsagesByYearAndMonth)
		r.GET("/usages/:id", controller.GetUsageByID)
		r.DELETE("/usages/:id", controller.DeleteUsage)
		r.POST("/usages", controller.CreateUsage)

		r.GET("/service", controller.GetServiceCharge)
		r.GET("/service/byyearmonth", controller.GetServiceChargeByYearAndMonth)
		r.PUT("/service/rooms/:RoomID", controller.UpdateServiceCharge)
		r.POST("/service", controller.CreateServiceCharge)

        //ระบบทำบิล
        r.GET("/billings", controller.GetBills)
		r.POST("/billing", controller.CreateBill)
		r.GET("/bills/:memberID", controller.GetBillByMemberID)

		r.POST("/pdf/upload", controller.UploadGeneratedPDF)
		r.GET("/pdf/:billingID", controller.GetGeneratedPDFByBillingID)
		r.POST("/pdf", controller.CreateGeneratedPDF)

		r.GET("/pdfstatus", controller.GetPDFstatus)

		r.GET("/pdflog", controller.GetPDFLogs)          
		r.POST("/pdflog", controller.SavePDFLog)      
		r.GET("/pdflog/:id", controller.GetPDFLogByID) 

        r.POST("/payment", controller.CreatePayment)
		r.PUT("/payment/:id/updateStatus", controller.UpdatePaymentStatus)
		r.GET("/payments", controller.GetAllPayments)
		r.GET("/payments/:id", controller.GetBillByID)
        r.GET("/payment/create/:id", controller.GetBillByID)
        r.POST("/payment/upload-slip", controller.UploadPaymentSlip)
        r.POST("/payment/create/:id", controller.CreatePayment)
        //r.PUT("/billing/:id", controller.UpdatePaymentStatus)
        r.Static("/slip", "./slip") // ใช้ static path เพื่อให้เข้าถึงรูป

}

    r.GET("/", func(c *gin.Context) {
        c.String(http.StatusOK, "API RUNNING...")
    })

    // Run the server
    r.Run()
}

func CORSMiddleware() gin.HandlerFunc {
    return func(c *gin.Context) {
        c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
        c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
        c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization, accept, origin, Cache-Control, X-Requested-With")
        c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT, DELETE, PATCH")

        if c.Request.Method == "OPTIONS" {
            c.AbortWithStatus(204)
            return
        }
        c.Next()
    }
}