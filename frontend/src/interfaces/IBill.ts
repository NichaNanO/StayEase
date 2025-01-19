export interface BillInterface {
    ID?: number;
  
    BillDate: Date;
    DueDate: Date;
    Note?: string;
    Total: number;
  
    RoomID: number;
    MemberID: number;
    BillStatusID: number;
    InvoiceNumber: string
}
  
  