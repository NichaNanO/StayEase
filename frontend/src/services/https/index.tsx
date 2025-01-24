import axios from "axios";
import { LoginInterface  } from "../../interfaces/Login";

// ระบบ สมาชิก
import { EmployeeInterface } from "../../interfaces/Employee";
import { ChangePasswordInterface } from "../../interfaces/ChangePassword";
import { MemberInterface } from "../../interfaces/Member";
import { ResetPasswordInterface } from "../../interfaces/ResetPassword";

// ระบบจัดการห้องพัก
import { RoomInterface } from "../../interfaces/Room";

// ระบบจัดการพื้นที่ส่วนกลาง
import { FacilityInterface } from "../../interfaces/Facility";

//ระบบเบิกของ
import { ApprovalInterface } from "../../interfaces/Approval";
import { RequestInterface } from "../../interfaces/Request";
// import { StatusInterface } from "../../interfaces/Status";
import { TypeInterface } from "../../interfaces/Type";

//ระบบแจ้งรับพัสดุ
import { ParcelInterface } from "../../interfaces/IParcel";
//ระบบบริการหอพัก
import { WorkInterface } from "../../interfaces/IWork";
import { ContractInterface } from "../../interfaces/IContract";

//ระบบคำนวณค่าใช้จ่ายหอพัก
import { Fee  ,FeeNoID} from "../../interfaces/IFee";
import { UsageLog } from "../../interfaces/IUsageLog";
import { Usage } from "../../interfaces/IUsage";
import { ServiceCharge } from "../../interfaces/IServiceCharge.ts";
//ระบบทำบิล
import { BillInterface } from "../../interfaces/IBill.ts";
import { PDFInterface } from "../../interfaces/IPDF.ts";

import { AudienceGroupInterface } from "../../interfaces/Audiencegroup.ts";
import { NewsInterface } from "../../interfaces/News.ts";
import { TagInterface } from "../../interfaces/Tag.ts";

const apiUrl = "https://api.stay-ease.online";
const Authorization = localStorage.getItem("token");
const Bearer = localStorage.getItem("token_type");

const requestOptions = {
  headers: {
    "Content-Type": "application/json",
    Authorization: `${Bearer} ${Authorization}`,
  },
};

async function SignIn(data: LoginInterface) {
    return await axios
      .post(`${apiUrl}/signIn`, data, requestOptions)
      .then((res) => res)
      .catch((e) => e.response);
}

// Employee
async function CreateEmployee(data: EmployeeInterface) {
  return await axios
    .post(`${apiUrl}/employee`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetEmployees() {
  return await axios
    .get(`${apiUrl}/employees`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetEmployeeByID(id: string) {
  return await axios
    .get(`${apiUrl}/employee/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateEmployee(id: string | undefined, data: EmployeeInterface) {
  return await axios
    .patch(`${apiUrl}/employee/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteEmployeeByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/employee/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CheckEmail(email: string) {
  return await axios
    .post(`${apiUrl}/checkEmail/${email}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CheckPhone(phoneNumber: string) {
  return await axios
    .post(`${apiUrl}/checkPhone/${phoneNumber}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CheckNationalID(nationalID: string) {
  return await axios
    .post(`${apiUrl}/checkNationalID/${nationalID}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function changePasswordEmployee(
  employeeID: string,
  payload: ChangePasswordInterface
) {
  return await axios
    .patch(
      `${apiUrl}/employee/${employeeID}/changePasswordEmployee`,
      payload,
      requestOptions
    )
    .then((res) => res)
    .catch((e) => e.response);
}

async function resetPasswordEmployee(
  employeeID: string,
  payload: ResetPasswordInterface
) {
  return await axios
    .patch(
      `${apiUrl}/employee/${employeeID}/resetPasswordEmployee`,
      payload,
      requestOptions
    )
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetGenders() {
  return await axios
    .get(`${apiUrl}/genders`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetPositionEmployee() {
  return await axios
    .get(`${apiUrl}/positionEmployee`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetPositions() {
  return await axios
    .get(`${apiUrl}/positions`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// Member
async function CreateMember(data: MemberInterface) {
  return await axios
    .post(`${apiUrl}/member`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetMembers() {
  return await axios
    .get(`${apiUrl}/members`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetMemberByID(id: string | undefined) {
  return await axios
    .get(`${apiUrl}/member/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateMember(id: string | undefined, data: MemberInterface) {
  return await axios
    .patch(`${apiUrl}/member/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteMemberByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/member/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function changePasswordMember(
  memberID: string,
  payload: ChangePasswordInterface
) {
  return await axios
    .patch(
      `${apiUrl}/member/${memberID}/chanagePasswordMember`,
      payload,
      requestOptions
    )
    .then((res) => res)
    .catch((e) => e.response);
}

async function resetPasswordMember(
  memberID: string,
  payload: ResetPasswordInterface
) {
  return await axios
    .patch(
      `${apiUrl}/member/${memberID}/resetPasswordMember`,
      payload,
      requestOptions
    )
    .then((res) => res)
    .catch((e) => e.response);
}

// Room

async function CreateRoom(data: RoomInterface) {
  return await axios
    .post(`${apiUrl}/room`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateRoom(id: string | undefined, data: RoomInterface) {
  return await axios
    .patch(`${apiUrl}/room/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteRoomByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/room/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetRooms() {
  return await axios
    .get(`${apiUrl}/rooms`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetRoomByID(id: string | undefined) {
  return await axios
    .get(`${apiUrl}/room/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CheckRoomName(roomName: string) {
  return await axios
    .post(`${apiUrl}/checkRoomName/${roomName}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// RoomType
async function GetRoomTypes() {
  return await axios
    .get(`${apiUrl}/roomtypes`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// RoomType
async function GetPetAllows() {
  return await axios
    .get(`${apiUrl}/petallows`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// Facility
async function CreateFacility(data: FacilityInterface) {
  return await axios
    .post(`${apiUrl}/facility`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateFacility(id: string | undefined, data: FacilityInterface) {
  return await axios
    .patch(`${apiUrl}/facility/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteFacilityByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/facility/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetFacilitys() {
  return await axios
    .get(`${apiUrl}/facilitys`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetFacilityOpen() {
  return await axios
    .get(`${apiUrl}/facilityOpen`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetFacilityByID(id: string | undefined) {
  return await axios
    .get(`${apiUrl}/facility/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CheckFacilityName(facilityName: string) {
  return await axios
    .post(`${apiUrl}/checkFacilityName/${facilityName}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// FacilityType
async function GetFacilityType() {
  return await axios
    .get(`${apiUrl}/facilitytype`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// FacilityStatus
async function GetFacilityStatus() {
  return await axios
    .get(`${apiUrl}/facilitystatus`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// Booking
async function GetBookingByID(id: string) {
  return await axios
    .get(`${apiUrl}/booking/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetBookingFacilityByID(id: string) {
  return await axios
    .get(`${apiUrl}/bookingsFacility/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetBookingMemberByID(id: string) {
  return await axios
    .get(`${apiUrl}/bookingMembers/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetMemberBookingByID(id: string) {
  return await axios
    .get(`${apiUrl}/memberBooking/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateBooking(data: RoomInterface) {
  return await axios
    .post(`${apiUrl}/booking`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteBookingByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/booking/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteBookingByFacilityID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/bookings/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CheckBooking(data: any) {
  return await axios
    .put(`${apiUrl}/checkBooking`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

//ระบบเบิกของ
// Approval Services
async function GetAllApprovals() {
  return await axios
    .get(`${apiUrl}/approvals`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetApprovalById(id: string) {
  return await axios
    .get(`${apiUrl}/approval/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateApproval(data: ApprovalInterface) {
  return await axios
    .post(`${apiUrl}/approval`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateApprovalById(id: string, data: ApprovalInterface) {
  return await axios
    .put(`${apiUrl}/approval/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteApprovalById(id: string) {
  return await axios
    .delete(`${apiUrl}/approval/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// Request Services
async function GetAllRequests() {
  return await axios
    .get(`${apiUrl}/requests`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// ดึงข้อมูลที่ถูกลบแล้ว
async function GetAllDeletedRequests() {
  return await axios
    .get(`${apiUrl}/requests/deleted`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetRequestById(id: string) {
  return await axios
    .get(`${apiUrl}/request/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateRequest(data: RequestInterface) {
  return await axios
    .post(`${apiUrl}/request`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateRequestById(id: string, data: RequestInterface) {
  return await axios
    .put(`${apiUrl}/request/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteRequestById(id: string) {
  return await axios
    .delete(`${apiUrl}/request/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// Status Services
async function GetAllStatuses() {
  return await axios
    .get(`${apiUrl}/statuses`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetStatusById(id: string) {
  return await axios
    .get(`${apiUrl}/status/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// Type Services
async function GetAllTypes() {
  return await axios
    .get(`${apiUrl}/types`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetTypeById(id: string) {
  return await axios
    .get(`${apiUrl}/type/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateType(data: TypeInterface) {
  return await axios
    .post(`${apiUrl}/type`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateTypeById(id: string, data: TypeInterface) {
  return await axios
    .put(`${apiUrl}/type/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteTypeById(id: string) {
  return await axios
    .delete(`${apiUrl}/type/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

//ระบบแจ้งข่าวสาร
// Get all audience groups
async function GetAllAudienceGroups() {
  return await axios
    .get(`${apiUrl}/audiencegroups`, requestOptions)
    .then((res) => res.data)
    .catch((e) => e.response);
}

// Get a specific audience group by ID
async function GetAudienceGroupByID(id: string) {
  return await axios
    .get(`${apiUrl}/audiencegroup/${id}`, requestOptions)
    .then((res) => res.data)
    .catch((e) => e.response);
}

// Create a new audience group
async function CreateAudienceGroup(data: AudienceGroupInterface) {
  return await axios
    .post(`${apiUrl}/audiencegroup`, data, requestOptions)
    .then((res) => res.data)
    .catch((e) => e.response);
}

// Update an existing audience group
async function UpdateAudienceGroup(id: string, data: AudienceGroupInterface) {
  return await axios
    .put(`${apiUrl}/audiencegroup/${id}`, data, requestOptions)
    .then((res) => res.data)
    .catch((e) => e.response);
}

// Delete an audience group
async function DeleteAudienceGroup(id: string) {
  return await axios
    .delete(`${apiUrl}/audiencegroup/${id}`, requestOptions)
    .then((res) => res.data)
    .catch((e) => e.response);
}

// Get all news
async function GetAllNews() {
    return await axios
      .get(`${apiUrl}/news`, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Get a specific news by ID
  async function GetNewsByID(id: string) {
    return await axios
      .get(`${apiUrl}/news/${id}`, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Create a new news
  async function CreateNews(data: NewsInterface) {
    return await axios
      .post(`${apiUrl}/news`, data, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Update an existing news
  async function UpdateNews(id: string, data: NewsInterface) {
    return await axios
      .put(`${apiUrl}/news/${id}`, data, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Soft delete a news
  async function DeleteNews(id: string) {
    return await axios
      .delete(`${apiUrl}/news/${id}`, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Get all deleted news
  async function GetAllDeletedNews() {
    return await axios
      .get(`${apiUrl}/deleted-news`, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }

  // Get all tags
async function GetAllTags() {
    return await axios
      .get(`${apiUrl}/tags`, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Get a specific tag by ID
  async function GetTagByID(id: string) {
    return await axios
      .get(`${apiUrl}/tags/${id}`, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Create a new tag
  async function CreateTag(data: TagInterface) {
    return await axios
      .post(`${apiUrl}/tags`, data, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Update an existing tag
  async function UpdateTag(id: string, data: TagInterface) {
    return await axios
      .put(`${apiUrl}/tags/${id}`, data, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }
  
  // Delete a tag
  async function DeleteTag(id: string) {
    return await axios
      .delete(`${apiUrl}/tags/${id}`, requestOptions)
      .then((res) => res.data)
      .catch((e) => e.response);
  }

//Parcel
async function CreateParcel(data: ParcelInterface) {
  return await axios
    .post(`${apiUrl}/parcel`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetParcels() {
  return await axios
    .get(`${apiUrl}/parcels`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetParcelByID(id: string) {
  return await axios
    .get(`${apiUrl}/parcel/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateParcel(id: string | undefined, data: ParcelInterface) {
  return await axios
    .patch(`${apiUrl}/parcel/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function PickParcel(id: string | undefined, data: ParcelInterface) {
  return await axios
    .patch(`${apiUrl}/pickup/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteParcelByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/parcel/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

//GetItemStatus
async function GetItemStatus() {
  return await axios
    .get(`${apiUrl}/getItemStatus`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

//IdentifyStatus
async function GetIdentifyStatus() {
  return await axios
    .get(`${apiUrl}/identifyStatus`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

//Work
async function CreateWork(data: WorkInterface) {
  return await axios
    .post(`${apiUrl}/work`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetWorks() {
  return await axios
    .get(`${apiUrl}/works`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetWorkByID(id: string) {
  return await axios
    .get(`${apiUrl}/work/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function AssignedWork(id: string | undefined, data: WorkInterface) {
  return await axios
    .patch(`${apiUrl}/assignedWork/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CompletedWork(id: string | undefined, data: WorkInterface) {
  return await axios
    .patch(`${apiUrl}/completedWork/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteWorkByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/work/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}




//ServiceType
async function GetServiceType() {
  return await axios
    .get(`${apiUrl}/serviceType`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
//TaskStatus
async function GetTaskStatus() {
  return await axios
    .get(`${apiUrl}/taskStatus`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

// Contract
async function GetContracts() {
  return await axios
    .get(`${apiUrl}/contracts`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function DeleteContractByID(id: string | undefined) {
  return await axios
    .delete(`${apiUrl}/contract/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetContractTypes() {
  return await axios
    .get(`${apiUrl}/contracttype`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function CreateContract(data: ContractInterface) {
  return await axios
    .post(`${apiUrl}/contract`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function GetContractByID(id: string) {
  return await axios
    .get(`${apiUrl}/contract/${id}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateContract(id: string, data: ContractInterface) {
  return await axios
    .patch(`${apiUrl}/contract/${id}`, data, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
async function ChangeContractStatus(id: string, newStatus: number) {
  return await axios
    .put(
      `${apiUrl}/contract/${id}/status`, // URL สำหรับเปลี่ยนสถานะ
      { status_id: newStatus }, // Payload สำหรับการเปลี่ยนสถานะ
      requestOptions // ใช้ requestOptions เพื่อส่ง headers
    )
    .then((res) => res)
    .catch((e) => e.response);
}

//ระบบคำนวณค่าใช้จ่ายหอพัก
const getAuthHeader = () => {
  const token = localStorage.getItem("token"); // ดึง token จาก localStorage
  const tokenType = localStorage.getItem("token_type") || "Bearer"; // ตรวจสอบว่ามี token_type หรือไม่ หากไม่มีให้ใช้ Bearer เป็นค่า default
  return token ? `${tokenType} ${token}` : null;
};

async function GetFees() {
  const requestOption ={
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

    const res = await fetch(`${apiUrl}/fees`, requestOption).then((res) => {
      if (res.status === 200) {
        return res.json();
      } else {
        throw new Error("Response is not JSON format");
      }
    });
    return res;
}


async function CreateFee(data: FeeNoID) {
const requestOptions = {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
};

try {
  const res = await fetch(`${apiUrl}/fees`, requestOptions);
  console.log(data);

  if (res.ok) {
    return await res.json();
  } else {
    const errorData = await res.json();
    console.error("Error creating fee:", errorData);
    return { success: false, message: errorData.error || "Unknown error" };
  }
} catch (error) {
  console.error("Network error:", error);
  return { success: false, message: "Network error occurred" };
}
}


async function UpdateFee(id: number, feeData: Fee) {
try {
  const response = await axios.put(`${apiUrl}/fees/${id}`, feeData, {
    headers: {
      "Content-Type": "application/json",
      Authorization: getAuthHeader(),
    },
  });
  

  return response.data;
} catch (error) {
  throw new Error("Unable to update fee");
}
}
async function DeleteFee(id: number) {
  try {
    const response = await axios.delete(`${apiUrl}/fees/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error("Unable to delete fee");
  }
}
async function GetUsages() {
  const requestOption ={
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

    const res = await fetch(`${apiUrl}/usages`, requestOption).then((res) => {
      if (res.status === 200) {
        return res.json();
      } else {
        throw new Error("Response is not JSON format");
      }
    });
    return res;
}

async function GetUsageByYearMonth({ Year, Month }: { Year: number; Month: number }) {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

  const queryParams = new URLSearchParams({ Year: Year.toString(), Month: Month.toString() }).toString();
  const url = `${apiUrl}/usages/byyearmonth?${queryParams}`;

  try {
    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to fetch usages:", error.message);
      throw error; // ส่ง error กลับไป
    } else {
      console.error("An unexpected error occurred", error);
      throw new Error("An unexpected error occurred");
    }
  }
}
async function UpdateUsage(id: number, usageData: Usage) {
  try {
    const response = await axios.put(`${apiUrl}/usages/${id}`, usageData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: getAuthHeader(),
      },
    });
    

    return response.data;
  } catch (error) {
    throw new Error("Unable to update usage");
  }
}
async function CreateUsage(data: Usage) {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };

  try {
    const res = await fetch(`${apiUrl}/usages`, requestOptions);
    console.log(data);

    if (res.ok) {
      return await res.json();
    } else {
      const errorData = await res.json();
      console.error("Error creating usage:", errorData);
      return { success: false, message: errorData.error || "Unknown error" };
    }
  } catch (error) {
    console.error("Network error:", error);
    return { success: false, message: "Network error occurred" };
  }
}
async function GetUsageLog() {
  const requestOption ={
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

    const res = await fetch(`${apiUrl}/usagelog`, requestOption).then((res) => {
      if (res.status === 200) {
        return res.json();
      } else {
        throw new Error("Response is not JSON format");
      }
    });
    return res;
}


async function UpdateUsageLog(RoomID: number, payload: Omit<UsageLog, 'RoomID' | 'ID'>) {
  try {
    const response = await axios.put(`${apiUrl}/usagelog/rooms/${RoomID}`, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: getAuthHeader(),
      },
    });
    

    return response.data;
  } catch (error) {
    throw new Error("Unable to update usagelog");
  }
}
async function GetServiceCharge() {
  const requestOption ={
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

    const res = await fetch(`${apiUrl}/service`, requestOption).then((res) => {
      if (res.status === 200) {
        return res.json();
      } else {
        throw new Error("Response is not JSON format");
      }
    });
    return res;
}
async function GetServiceByYearMonth({ Year, Month }: { Year: number; Month: number }) {
  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

  const queryParams = new URLSearchParams({ Year: Year.toString(), Month: Month.toString() }).toString();
  const url = `${apiUrl}/service/byyearmonth?${queryParams}`;

  try {
    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to fetch usages:", error.message);
      throw error; // ส่ง error กลับไป
    } else {
      console.error("An unexpected error occurred", error);
      throw new Error("An unexpected error occurred");
    }
  }
}
async function CreateServiceCharge(data: ServiceCharge) {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };

  try {
    const res = await fetch(`${apiUrl}/service`, requestOptions);
    console.log(data);

    if (res.ok) {
      return await res.json();
    } else {
      const errorData = await res.json();
      console.error("Error creating servicecharge:", errorData);
      return { success: false, message: errorData.error || "Unknown error" };
    }
  } catch (error) {
    console.error("Network error:", error);
    return { success: false, message: "Network error occurred" };
  }
}

async function UpdateServiceCharge(RoomID: number, payload: Omit<ServiceCharge, 'RoomID' | 'ID'>) {
  try {
    const response = await axios.put(`${apiUrl}/service/rooms/${RoomID}`, payload, {
      headers: {
        "Content-Type": "application/json",
        Authorization: getAuthHeader(),
      },
    });
    

    return response.data;
  } catch (error) {
    throw new Error("Unable to update servicecharge");
  }
}

// ระบบทำบิล
async function GetBills() {
  const requestOption ={
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

    const res = await fetch(`${apiUrl}/billings`, requestOption).then((res) => {
      if (res.status === 200) {
        return res.json();
      } else {
        throw new Error("Response is not JSON format");
      }
    });
    return res;
}

async function CreateBill(data: BillInterface) {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };

  try {
    const res = await fetch(`${apiUrl}/billing`, requestOptions);
    console.log(data);

    if (res.ok) {
      return await res.json();
    } else {
      const errorData = await res.json();
      console.error("Error creating bill:", errorData);
      return { success: false, message: errorData.error || "Unknown error" };
    }
  } catch (error) {
    console.error("Network error:", error);
    return { success: false, message: "Network error occurred" };
  }
}

async function GetBillByMemberID(MemberID: number) {
  try {
    const response = await axios.get(`${apiUrl}/bills/${MemberID}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: getAuthHeader(),  // เพิ่ม header สำหรับการยืนยันตัวตน
      },
    });

    return response.data;
  } catch (error) {
    console.error("Unable to get bills:", error);
    throw new Error("Unable to fetch bills");
  }
}

async function GetGeneratedPDFByBillingID(billingID: number) {
  const token = localStorage.getItem("token"); // ดึง Token จาก LocalStorage
  if (!token) {
    throw new Error("No authorization token found. Please log in.");
  }

  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // เพิ่ม Bearer Token ลงใน Header
    },
  };

  const url = `${apiUrl}/pdf/${billingID}`; // URL Endpoint สำหรับดึงข้อมูล PDF ตาม BillingID

  try {
    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json(); // แปลงข้อมูลจาก JSON
    return data; // คืนค่า JSON ของข้อมูล PDF ที่ดึงมา
  } catch (error) {
    if (error instanceof Error) {
      console.error("Failed to fetch generated PDFs:", error.message);
      throw error; // โยน Error ให้ฝั่งที่เรียกใช้
    } else {
      console.error("An unexpected error occurred", error);
      throw new Error("An unexpected error occurred");
    }
  }
}



const UploadGeneratedPDF = async function ({
  billingID,
  file,
}: {
  billingID: number;
  file: File;
}) {
  try {
    const formData = new FormData();
    formData.append("bill", JSON.stringify({ BillingID: billingID })); // ใส่ JSON string ของ BillingID
    formData.append("file", file);

    const response = await fetch(`${apiUrl}/pdf/upload`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Failed to upload file: ${response.statusText}`);
    }

    // Return JSON response containing filePath from backend
    return await response.json();
  } catch (error) {
    console.error("Error uploading PDF:", error);
    throw error;
  }
};




async function CreateGeneratedPDF(data: PDFInterface) {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };

  try {
    const res = await fetch(`${apiUrl}/pdf`, requestOptions);
    console.log(data);

    if (res.ok) {
      return await res.json();
    } else {
      const errorData = await res.json();
      console.error("Error creating pdf:", errorData);
      return { success: false, message: errorData.error || "Unknown error" };
    }
  } catch (error) {
    console.error("Network error:", error);
    return { success: false, message: "Network error occurred" };
  }
}

async function GetPDFstatus() {
  const requestOption ={
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

    const res = await fetch(`${apiUrl}/pdfstatus`, requestOption).then((res) => {
      if (res.status === 200) {
        return res.json();
      } else {
        throw new Error("Response is not JSON format");
      }
    });
    return res;
}

async function SavePDFLog(data: {
  BillingID: number;
  PDFStatusID: number;
  ErrorMessage?: string;
  MemberID: number;
}) {
  console.log("Sending log data to API:", data); 

  try {
    const res = await axios.post(`${apiUrl}/pdflog`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.status === 200) {
      console.log("Log saved successfully:", res.data);
      return res.data;
    } else {
      console.error("Error saving log:", res);
      return { success: false, message: "Failed to save log" };
    }
  } catch (error) {
    console.error("Network error while saving log:", error);
    return { success: false, message: "Network error occurred" };
  }
}

async function GetBillByID(BillingID: string) {
  return await axios
    .get(`${apiUrl}/payment/create/${BillingID}`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}
async function UploadSlip(formData: FormData) {
  try {
    const response = await axios.post(`${apiUrl}/api/payment/slip`, formData, requestOptions);
    return response.data; // คืนค่าผลลัพธ์จากการตอบกลับ
  } catch (error) {
    console.error("Error uploading slip:", error);
    throw error;
  }
}

async function GetAllPayments() {
  return await axios
    .get(`${apiUrl}/payments`, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdatePaymentStatus(data: { billingID: number, status: string, employeeID: number }) {
  const { billingID, status, employeeID } = data; 

  return await axios
    .patch(`${apiUrl}/payment/${billingID}/updateStatus`, { billStatusID: status, employeeID }, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

async function UpdateBillingStatus(BillingID: string, status: string) {
  return await axios
    .patch(`${apiUrl}/payment/${BillingID}/updateStatus`, { status }, requestOptions)
    .then((res) => res)
    .catch((e) => e.response);
}

export {
  SignIn,
  
  // ระบบสมาชิก
  CreateEmployee,
  GetEmployees,
  GetEmployeeByID,
  UpdateEmployee,
  DeleteEmployeeByID,
  changePasswordEmployee,
  resetPasswordEmployee,

  CheckEmail,
  CheckPhone,
  CheckNationalID,
  GetGenders,
  GetPositions,
  GetPositionEmployee,

  CreateMember,
  GetMembers,
  GetMemberByID,
  UpdateMember,
  DeleteMemberByID,
  changePasswordMember,
  resetPasswordMember,

  //ระบบจัดการห้องพัก
  CreateRoom,
  UpdateRoom,
  DeleteRoomByID,
  CheckRoomName,
  GetRooms,
  GetRoomByID,
  GetPetAllows,
  GetRoomTypes,

  //ระบบจัดการพื้นที่ส่วนกลาง
  CreateFacility,
  UpdateFacility,
  DeleteFacilityByID,
  GetFacilitys,
  GetFacilityOpen,
  GetFacilityByID,
  CheckFacilityName,
  GetFacilityType,
  GetFacilityStatus,

  CreateBooking,
  DeleteBookingByID,
  DeleteBookingByFacilityID,
  GetBookingByID,
  GetBookingFacilityByID,
  GetMemberBookingByID,
  GetBookingMemberByID,
  CheckBooking,

  //ระบบเบิกของ
  GetAllApprovals,
  GetApprovalById,
  CreateApproval,
  UpdateApprovalById,
  DeleteApprovalById,
  GetAllRequests,
  GetAllDeletedRequests,
  GetRequestById,
  CreateRequest,
  UpdateRequestById,
  DeleteRequestById,
  GetAllStatuses,
  GetStatusById,
  GetAllTypes,
  GetTypeById,
  CreateType,
  UpdateTypeById,
  DeleteTypeById,

  //ระบบแจ้งข่าวสาร
  GetAllAudienceGroups,
  GetAudienceGroupByID,
  CreateAudienceGroup,
  UpdateAudienceGroup,
  DeleteAudienceGroup,
  GetAllNews,
  GetNewsByID,
  CreateNews,
  UpdateNews,
  DeleteNews,
  GetAllDeletedNews,
  GetAllTags,
  GetTagByID,
  CreateTag,
  UpdateTag,
  DeleteTag,

  //ระบบแจ้งรับพัสดุ
  CreateParcel,
  GetParcels,
  GetParcelByID,
  UpdateParcel,
  PickParcel,
  DeleteParcelByID,
  GetItemStatus,
  GetIdentifyStatus,

  //ระบบบริการหอพัก
  CreateWork,
  GetWorks,
  GetWorkByID,
  AssignedWork,
  CompletedWork,
  DeleteWorkByID,

  GetServiceType,
  GetTaskStatus,

  CreateContract,
  GetContracts,
  DeleteContractByID,

  GetContractTypes,
  GetContractByID,
  UpdateContract,

  GetBillByID,
  UploadSlip,
  GetAllPayments,
  UpdatePaymentStatus,
  ChangeContractStatus,

  //ระบบคำนวณค่าใช้จ่ายหอพัก
  GetFees,
  CreateFee,
  UpdateFee,
  DeleteFee,
  GetUsages,
  GetUsageByYearMonth,
  UpdateUsage,
  CreateUsage,
  GetUsageLog,
  UpdateUsageLog,
  GetServiceCharge,
  GetServiceByYearMonth,
  CreateServiceCharge,
  UpdateServiceCharge,

  //ระบบทำบิล
  GetBills,
  GetBillByMemberID,
  CreateBill,
  GetGeneratedPDFByBillingID,
  UploadGeneratedPDF,
  CreateGeneratedPDF,
  GetPDFstatus,
  SavePDFLog,
  UpdateBillingStatus,

}