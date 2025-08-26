import { NgModule } from '@angular/core';
import { BrowserModule, DomSanitizer } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Font Awesome imports
import { FontAwesomeModule, FaIconLibrary } from  '@fortawesome/angular-fontawesome';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';

import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PackageListComponent } from './components/package-list/package-list.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './components/home/home.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CourseDetailsComponent } from './components/course-details/course-details.component';
import { CoursesListComponent } from './components/courses-list/courses-list.component';
import { CourseFilterPipe } from './components/courses-list/course-filter.pipe';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { PackageDetailsComponent } from './components/package-detials/package-details.component';
import { CourseCreateComponent } from './components/create-course/create-course.component';
import { InstructorDashboardComponent } from './components/instructor-dashboard/instructor-dashboard.component';
import { DashbordUserComponent } from './components/dashbord-user/dashbord-user.component';
import { LessonComponent } from './components/lesson/lesson.component';
import { AuthInterceptor } from './interceptors/auth';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    PackageListComponent,
    PackageDetailsComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    CourseDetailsComponent,
    CoursesListComponent,
    CourseFilterPipe,
    CheckoutComponent,
    CourseCreateComponent,
    InstructorDashboardComponent,
    DashbordUserComponent,
    LessonComponent,
  

    
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    RouterModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    FontAwesomeModule ,
    

  ],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor(library: FaIconLibrary) {
    // Add an icon to the library for convenient access in other components
    library.addIconPacks(fas, far, fab);
  }
}

