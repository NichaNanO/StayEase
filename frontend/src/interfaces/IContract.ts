export interface ContractInterface {
  id?: number; // ID ของสัญญา
  ID?: number; // ID ของสัญญา
  startDate?: string; // วันที่เริ่มต้นสัญญา
  endDate?: string; // วันที่สิ้นสุดสัญญา
  securityDeposit?: number; // ค่ามัดจำ
  note?: string; // หมายเหตุ
  status_id?: number; 

  // Foreign Keys
  room?: {
    [x: string]: any;
    room_type_id?: any;
  };
  roomId?: number; // ID ของห้องพัก
  room_id?:number;
  contractTypeId?: number; // ID ของประเภทสัญญา
  status?:{
    ID?: number;
    Status: string;
  }; 
  EmployeeID?: number; // ID ของพนักงาน

  // ความสัมพันธ์กับ Member
  member_id?: string;
  member?: {
    ID?: number;
    FirstName?: string;
    LastName?: string;
  };

  // ความสัมพันธ์กับ Room
  Room?: {
    ID?: number;
    RoomName: string;
  };

  // ความสัมพันธ์กับ Employee
  Employee?: {
    ID?: number;
    FirstName?: string;
    LastName?: string;
  };
}
