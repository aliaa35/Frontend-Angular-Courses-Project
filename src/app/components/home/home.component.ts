import { Component, OnInit } from '@angular/core';
// import { CoursesService } from '../../services/courses.service';
// import { Cours } from 'src/app/models/cours';
// import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Observable } from 'rxjs';
import { RouteConfigLoadStart } from '@angular/router';
import { Router } from '@angular/router';
import { CoursesService } from 'src/app/service/courses.service';
import { Cours } from 'src/app/models/cours';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  popularCourses: Cours[] = [];
  loading: boolean = true;
  constructor(private courseService: CoursesService,private router: Router) {}
  ngOnInit(): void {
    this.courseService.getCourses().subscribe({
      next: (res) => {
        this.popularCourses = res.slice(0, 5);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching courses:', err);
        this.loading = false;
      }
    });

  }
  getCourseById(id: string) {
    this.courseService.getCourseById(id);
    this.router.navigate(["/course-details", id]);
  }
  hero = {
    title: 'Learn Skills That Matter',
    subtitle: 'Master new technologies with personalized learning paths and AI-powered recommendations',
    cta: `Start Learning`
  };
  stats = [
    { number: '20K+', label: 'Students' },
    { number: '500+', label: 'Courses' },
    { number: '150+', label: 'Instructors' }
  ];
  categories = [
    { name: 'Data Science', courses: 120, icon: 'fa-solid fa-chart-bar', color: 'icon-blue' },
    { name: 'Design', courses: 85, icon: 'fa-solid fa-paintbrush', color: 'icon-purple' },
    { name: 'Business', courses: 150, icon: 'fa-solid fa-briefcase', color: 'icon-green' },
    { name: 'Marketing', courses: 60, icon: 'fa-solid fa-bullhorn', color: 'icon-orange' },
    { name: 'Programming', courses: 200, icon: 'fa-solid fa-code', color: 'icon-red' },
  ];    
  features = [
    {
      icon: 'fa-solid fa-brain',
      title: 'AI-Powered Learning',
      description: 'Personalized recommendations based on your learning style and goals'
    },
    {
      icon: 'fa-solid fa-bookmark',
      title: 'Structured Paths',
      description: 'Follow carefully crafted learning paths to achieve your career goals'
    },
    {
      icon: 'fa-solid fa-language',
      title: 'Arabic Content',
      description: 'Native Arabic content and RTL support for Arabic-speaking learners'
    },
    {
      icon: 'fa-solid fa-certificate',
      title: 'Certificates',
      description: 'Earn industry-recognized certificates upon course completion'
    }
  ];
  testimonials=[
    {
      name: 'John Doe',
      role: 'Software Engineer',
      company: 'Tech Corp',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      content: 'This course changed my life! I learned so much and now I have a job.'
    },
    {
      name: 'Jane Smith',
      role: 'Marketing Manager',
      company: 'Marketing Agency',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      content: 'The course was great! I learned a lot and now I have a better job.'
    },
    {
      name: 'John Doe',
      role: 'Software Engineer',
      company: 'Tech Corp',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      content: 'This course changed my life! I learned so much and now I have a job.'
    }
  ]
  

}

