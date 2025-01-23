export interface MemberInterface {
    ID?: number;
    FirstName?: string;
    LastName?: string;
    PhoneNumber?: string;
    NationalId? : string;
    Email?: string;
    Password?: string;
    Profile?: string;
    GenderID?: number;
    PositionID?: number;
    EmployeeID?: number;

    Gender? : {
        ID?: number;
        Name?: string;
    }

    Employee? : {
        FirstName?: string;
        LastName?: string;
    }
}