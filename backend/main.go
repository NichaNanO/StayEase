package main

import (
	"net/http"
	"github.com/sut67/team02/config"
	"github.com/sut67/team02/controller"
	"github.com/sut67/team02/middlewares"
	"github.com/gin-gonic/gin"
)

const PORT = "8000"

func main() {
   // open connection database
    config.ConnectionDB()

   // Generate databases
    config.SetupDatabase()

    r := gin.Default()
    r.Use(CORSMiddleware())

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

        //Room Routes
        r.POST("/room", controller.CreateRoom)
        r.PATCH("/room/:id", controller.UpdateRoom)
        r.DELETE("/room/:id", controller.DeleteRoom)
        r.GET("/room/:id", controller.GetRoomByID)
        r.GET("/rooms", controller.GetRooms)
        r.POST("/checkRoomName/:roomName", controller.CheckRoomName)
        r.GET("/roomtypes", controller.GetRoomTypes) //RoomType
        r.GET("/petallows", controller.GetPetAllows) //PetAllow

        // Gender Routes
        r.GET("/genders", controller.GetGenders)

        // Position Routes
        r.GET("/positions", controller.GetPositions)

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

        router.GET("/contracts", controller.GetContracts)
		router.GET("/contract/:id", controller.GetContractByID)
		router.POST("/contract", controller.CreateContract)
		router.PATCH("/contract/:id", controller.UpdateContract)
		router.DELETE("/contract/:id", controller.DeleteContract)

        

        router.GET("/contracttype", controller.GetContractTypes)
		// main.go หรือไฟล์ที่ใช้ตั้งค่า router
		router.Static("/uploads", "./uploads/contracts")
		router.PUT("/room/:id", controller.UpdateRoomType)
		router.PUT("/contract/:id/status", controller.ChangeContractStatus)

        //ระบบคำนวณค่าใช้จ่ายหอพัก
        router.GET("/fees", controller.GetFees)
		router.POST("/fees", controller.CreateFee)
		router.GET("/fees/:id", controller.GetFeeByID)
		router.PUT("/fees/:id", controller.UpdateFee)
		router.DELETE("/fees/:id", controller.DeleteFee)

		router.GET("/usagelog", controller.GetUsageLog)
		router.PUT("/usagelog/rooms/:RoomID", controller.UpdateUsageLog)

		router.GET("/usages", controller.GetUsages)
		router.GET("/usages/byyearmonth", controller.GetUsagesByYearAndMonth)
		router.GET("/usages/:id", controller.GetUsageByID)
		router.DELETE("/usages/:id", controller.DeleteUsage)
		router.POST("/usages", controller.CreateUsage)

		router.GET("/service", controller.GetServiceCharge)
		router.GET("/service/byyearmonth", controller.GetServiceChargeByYearAndMonth)
		router.PUT("/service/rooms/:RoomID", controller.UpdateServiceCharge)
		router.POST("/service", controller.CreateServiceCharge)

        //ระบบทำบิล
        router.GET("/billings", controller.GetBills)
		router.POST("/billing", controller.CreateBill)
		router.GET("/bills/:memberID", controller.GetBillByMemberID)

		router.POST("/pdf/upload", controller.UploadGeneratedPDF)
		router.GET("/pdf/:billingID", controller.GetGeneratedPDFByBillingID)
		router.POST("/pdf", controller.CreateGeneratedPDF)

		router.GET("/pdfstatus", controller.GetPDFstatus)

		router.GET("/pdflog", controller.GetPDFLogs)          
		router.POST("/pdflog", controller.SavePDFLog)      
		router.GET("/pdflog/:id", controller.GetPDFLogByID) 


}

    r.GET("/", func(c *gin.Context) {
        c.String(http.StatusOK, "API RUNNING... PORT: %s", PORT)
    })

    // Run the server
    r.Run("localhost:" + PORT)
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