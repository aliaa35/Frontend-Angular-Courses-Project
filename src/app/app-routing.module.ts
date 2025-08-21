import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { loginGuard } from './guards/login.guard';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { PackageListComponent } from './components/package-list/package-list.component';
import { CoursesListComponent } from './components/courses-list/courses-list.component';
import { CourseDetailsComponent } from './components/course-details/course-details.component';
import {  HomeComponent } from './components/home/home.component';
import { PackageDetialsComponent } from './components/package-detials/package-detials.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent, },
  { path: 'register', component: RegisterComponent},
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'package-list', component: PackageListComponent},
  { path: 'package-detials/:id', component: PackageDetialsComponent},    
  { path: 'courses-list', component: CoursesListComponent},
  { path: 'course-details/:id', component: CourseDetailsComponent},
  { path: 'home', component: HomeComponent},
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}