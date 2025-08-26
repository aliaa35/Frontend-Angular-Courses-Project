import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CoursesService } from 'src/app/service/courses.service';

@Component({
  selector: 'app-course-create',
  templateUrl: './create-course.component.html',
  styleUrls: ['./create-course.component.css']
})
export class CourseCreateComponent implements OnInit {
  courseForm!: FormGroup;

  categories = ['Frontend', 'Backend', 'AI'];
  levels = ['Beginner', 'Intermediate', 'Advanced'];

  constructor(private fb: FormBuilder, private router: Router, private courseService: CoursesService) {}

  ngOnInit(): void {
    this.courseForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      level: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      duration: [1, [Validators.required, Validators.min(1)]],
      videoUrl: ['', Validators.required],
      videoFile: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.courseForm.valid) {
      const newCourse = this.courseForm.value;
      console.log('Creating course:', newCourse);
      this.courseService.createCourse(newCourse).subscribe({
        next: (res: any) => {
          console.log('Course created successfully:', res);
          this.closeModal();
        },
        error: (err: any) => {
          console.error('Error creating course:', err);
        }
      })
      this.closeModal();
    }
  }

  closeModal() {
    this.router.navigate(['/dashboard']); // ترجع للداش بورد
  }
}
