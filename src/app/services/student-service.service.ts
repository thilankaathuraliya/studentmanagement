import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonServiceService } from './common-service.service';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentServiceService {
private endpoint = 'students';
  constructor(private api:CommonServiceService) { }

  getStudents():Observable<Student[]>{
    return this.api.get<Student[]>(this.endpoint);
  }  
  
  postStudent(body:Student):Observable<Student>{
    return this.api.post<Student>(this.endpoint,body);
  }

  updateStudent(id:number,body:any):Observable<Student>{
    const endPoint = `${this.endpoint}/${id}`;
    return this.api.put<Student>(endPoint,body);
  }

}
