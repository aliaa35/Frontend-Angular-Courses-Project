import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { loginGuard } from './guards/login.guard';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
// import { PackageListComponent } from './components/package-list/package-list.component';
import { CoursesListComponent } from './components/courses-list/courses-list.component';
import { CourseDetailsComponent } from './components/course-details/course-details.component';
import {  HomeComponent } from './components/home/home.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { PackageListComponent } from './components/package-list/package-list.component';
import { PackageDetailsComponent } from './components/package-detials/package-details.component';
import { CourseCreateComponent } from './components/create-course/create-course.component';
import { InstructorDashboardComponent } from './components/instructor-dashboard/instructor-dashboard.component';
import { DashbordUserComponent } from './components/dashbord-user/dashbord-user.component';
import { LessonComponent } from './components/lesson/lesson.component';
// import { DashboardComponent } from './components/instructor-dashboard/instructor-dashboard.component';




const routes: Routes = [
  { path: 'login', component: LoginComponent, },
  { path: 'register', component: RegisterComponent},
  // { path: '', redirectTo: 'login', pathMatch: 'full' },
  // { path: '', redirectTo: '/packages', pathMatch: 'full' }
  { path: 'package-list', component: PackageListComponent},
  { path: 'package-details/:id', component: PackageDetailsComponent },        
  { path: 'courses-list', component: CoursesListComponent},
  { path: 'course-details/:id', component: CourseDetailsComponent},
  { path: 'home', component: HomeComponent},
  { path: 'create-course', component: CourseCreateComponent},
  // { path: 'checkout/:id', component: CheckoutComponent},
  { path: 'instructor', component: InstructorDashboardComponent},
  { path: 'instructor/my-courses', component: InstructorDashboardComponent},
  {path:"dash",component:DashbordUserComponent},
  { path: 'lesson/:id', component: LessonComponent }


];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}