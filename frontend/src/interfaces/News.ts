import { AudienceGroupInterface } from "./Audiencegroup.ts";
import { EmployeeInterface } from "./Employee.ts";
import { TagInterface } from "./Tag.ts";

export interface NewsInterface {
    ID?:            number;
    title?:      string;  
    content?:      string;      
    picture?:          string;    
    release_date?: string; 
    tag_id?:        number;
    tag?: TagInterface;     
	audiencegroup_id?:      number;
    audience_group?: AudienceGroupInterface;
    EmployeeID?: number;
    Employee?: EmployeeInterface;
}



