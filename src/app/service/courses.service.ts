import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cours } from '../models/cours';
// import { Cours } from '../models/cours';
@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private apiUrl = 'http://localhost:3000/courses/all';
  private apiUrl2 = 'http://localhost:3000/courses/get';

  constructor(private http: HttpClient) {}

  getCourses(): Observable<Cours[]> {
    return this.http.get<Cours[]>(this.apiUrl);
  }

  getCourseById(id: string): Observable<Cours> {
    return this.http.get<Cours>(`${this.apiUrl2}/${id}`);
  }

}

