import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { loginGuard } from './guards/login.guard';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { PackageListComponent } from './components/package-list/package-list.component';
import { PackageDetailsComponent } from './components/package-detials/package-detials.component';
import { CoursesListComponent } from './components/courses-list/courses-list.component';
import { CourseDetailsComponent } from './components/course-details/course-details.component';
import {  HomeComponent } from './components/home/home.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent, },
  { path: 'register', component: RegisterComponent, },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'package-list', component: PackageListComponent, canActivate: [loginGuard] },
  { path: 'package-details/:id', component: PackageDetailsComponent, canActivate: [loginGuard] },    
  { path: 'courses-list', component: CoursesListComponent},
  { path: 'course-details/:id', component: CourseDetailsComponent},
  { path: 'home', component: HomeComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}