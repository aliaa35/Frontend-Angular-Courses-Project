import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoursesListComponent } from '../components/courses-list/courses-list.component';
import { CourseFilterPipe } from '../components/courses-list/course-filter.pipe';


@NgModule({
  declarations: [
    CoursesListComponent,
    CourseFilterPipe
  ],
  imports: [
    CommonModule,
    FormsModule
    // Pipe standalone
  ],
  exports: [
    CoursesListComponent
  ]
})
export class CoursesModule {}