// import { Component, OnInit } from '@angular/core';
// import { CoursesService, Course } from '../../service/courses-list/courses.service';

// @Component({
//   selector: 'app-courses-list',
//   templateUrl: './courses-list.component.html',
//   styleUrls: ['./courses-list.component.css']
// })
// export class CoursesListComponent implements OnInit {
//   courses: Course[] = [];
//   filter: any = { category: '', level: '', language: '', free: false };
//   searchText: string = '';
//   showSidebar: boolean = false;

//   constructor(private coursesService: CoursesService) {}

//   ngOnInit(): void {
//     this.coursesService.getCourses().subscribe(data => this.courses = data);
//   }

//   toggleSidebar() {
//     this.showSidebar = !this.showSidebar;
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CoursesService} from 'src/app/service/courses.service';
import {Cours} from 'src/app/models/cours';
@Component({
  selector: 'app-courses-list',
  templateUrl: './courses-list.component.html',
  styleUrls: ['./courses-list.component.css']
})
export class CoursesListComponent implements OnInit {
  private apiUrl = 'http://localhost:3000/sort_or_filter';
  courses: Cours[] = [];
  filter: any = { category: '', level: '', language: '', free: false };
  searchText: string = '';
  showSidebar: boolean = false;

  constructor(private coursesService: CoursesService) {}

  ngOnInit(): void {
    this.coursesService.getCourses().subscribe({
      next: (data) => this.courses = data,
      error: (err) => console.error('Error loading courses:', (err))
    });
  }

  toggleSidebar() {
    this.showSidebar = !this.showSidebar;
  }
}
