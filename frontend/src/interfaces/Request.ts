export interface RequestInterface {
    ID?:            number;
    ItemName?:      string;  
    Quantity?:      number;      
    Note?:          string;    
    DateRequested?: string; 
    TypeID?:        number;      
	StatusID?:      number;
    EmployeeID?: number;
}
