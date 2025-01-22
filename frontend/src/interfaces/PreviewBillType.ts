export interface PreviewBillType {
    invoiceNumber: string;
    invoiceDate: string;
    companyName: string;
    companyAddress: string;
    companyTaxId: string;
    companyPhone: string;
    companyEmail: string;
    totalWater: number;
    totalElectricity: number;
    total: number;
    roomrent: number;
    otherCharges: number;
    water: {
      units: number;
      unitPrice: number;
    };
    electricity: {
      units: number;
      unitPrice: number;
    };
    resident: string;
    room: string;
    note?: string;
    BillDate?: string;
    DueDate?: string;
  }

  
 export interface RecordType {
    resident: string;
    room: string;
    note?: string;
    water: {
      units: number;
      unitPrice: number;
    };
    electricity: {
      units: number;
      unitPrice: number;
    };
    roomrent: number;
    otherCharges: number;
    RoomID: number;
    MemberID: number;
  }

  export interface BillRecord {
    id: number;
    month: string;
    rent: number;
    water: number;
    electricity: number;
    serviceFee: number;
    total: number;
    status: string;
    filePath: string | null;
  }