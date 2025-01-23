export interface PaymentInterface {
    ID: number;                  // ID ของการชำระเงิน
    PaymentDate: string;         // วันที่ชำระเงิน (ISO Date String)
    AmountPaid: number;          // จำนวนเงินที่ชำระ
    Note?: string;               // หมายเหตุ (ถ้ามี)
  
    memberID: number;            // ID ของสมาชิก
    employeeID: number;          // ID ของพนักงาน
    BillingID: number;           // ID ของ Billing
  }
 