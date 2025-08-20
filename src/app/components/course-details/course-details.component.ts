import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CoursesService } from 'src/app/service/courses.service';
import { Cours } from 'src/app/models/cours';

@Component({
  selector: 'app-course-details',
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.css']
})
export class CourseDetailsComponent implements OnInit {
  course!: Cours;
  constructor(private courseService: CoursesService,private route: ActivatedRoute,private router: Router){}
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.courseService.getCourseById(id).subscribe((course) => {
          this.course = course;
        });
      } else {
        console.error('No course ID provided in route!');
      }
    });
  }  
  goToCheckout() {
    this.router.navigate(['/home']);
}
}
