export interface PaymentSlipInterface {
    id: number;           // ID ของ Slip การชำระเงิน
    slipFile: Uint8Array; // ข้อมูลไฟล์ Slip ในรูปแบบ Byte Array
    uploadDate: string;   // วันที่อัปโหลด (ISO Date String)
  
    paymentID: number;    // ID ของ Payment
    
  }
  