export interface EmployeeInterface {
    ID?: number;
    FirstName?: string;
    LastName?: string;
    PhoneNumber?: string;
    NationalId? : string;
    Email?: string;
    Password?: string;
    Profile?: string;
    PositionID?: number;
    GenderID?: number;

    Gender? : {
        ID?: number;
        Name?: string;
    }

    Position? : {
        ID?: number;
        Name?: string;
    }
}