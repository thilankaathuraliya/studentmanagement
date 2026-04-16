import { Subject } from "./subject";
import { Teacher } from "./teacher";
export interface Student {
    id: number;
    name:string;
    subjects:Subject[];
    teachers:Teacher[];

}
