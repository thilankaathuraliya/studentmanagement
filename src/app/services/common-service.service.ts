import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonServiceService {
private baseUrl = 'http://localhost:5129';
  constructor(private http: HttpClient) {}
  private CreateHeader():HttpHeaders{
    return new HttpHeaders({
      'Content-Type':'application/json'
    });
  }

  get<T>(endpoint:string):Observable<T>{
    const url=`${this.baseUrl}/${endpoint}`;
    const headers=this.CreateHeader();
    return this.http.get<T>(url,{headers});
  }

  post<T>(enndPoint:string,data:any):Observable<T>{
    const url=`${this.baseUrl}/${enndPoint}`;
    const headers=this.CreateHeader();
    return this.http.post<T>(url,data,{headers});
  }
  
  put<T>(enndPoint:string,data:any):Observable<T>{
    const url=`${this.baseUrl}/${enndPoint}`;
    const headers=this.CreateHeader();
    return this.http.put<T>(url,data,{headers});
  }

}
