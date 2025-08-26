import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { Cours } from '../models/cours';
// import { Cours } from '../courses/models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private apiUrl = 'http://localhost:3000/courses/all'; 
  private apiUrl2 = 'http://localhost:3000/courses/get';

  constructor(private http: HttpClient) {}

  // تجيب كل الكورسات
  getCourses(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((items) => items.filter(item => item.type === 'course')) // فلترة
    );
  }

  // تجيب كل الباكدجات
  getPackages(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((items) => items.filter(item => item.type === 'package'))
    );
  }

  getPackageById(id: string): Observable<Cours> {
    return this.http.get<Cours>(`${this.apiUrl2}/${id}`);
  }

  getCourseById(id: string): Observable<Cours> {
    return this.http.get<Cours>(`${this.apiUrl2}/${id}`);
  }
  createCourse(course: Cours): Observable<Cours> {
    return this.http.post<Cours>(this.apiUrl, course);
  }
  // getInstructorCourses(instructorId: string): Observable<Cours[]> {
  //   const myCourses = this.getCourses().pipe(
  //     map((courses: Cours[]) => courses.filter((c: Cours) => c.instructorID.toString() === instructorId.toString()))
  //   );
  //   return myCourses;
  // }
}

