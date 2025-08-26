import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PackageService {
  private apiUrl = 'http://localhost:3000/courses/get-packages'; // هنا الباك اند الجديد
  private apiUrl2 = "http://localhost:3000/courses/all-packages";
  constructor(private http: HttpClient) { }

  // جلب كل الباكدجات
  getPackages(): Observable<any> {
    return this.http.get(this.apiUrl2);
  }

  // جلب باكدج معين بالـ id (لو محتاجينه)
  getPackageById(id: string): Observable<any> {
    return this.http.get(`http://localhost:3000/courses/get/${id}`);
  }

}


