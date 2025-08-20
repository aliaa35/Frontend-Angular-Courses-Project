// 
import { Pipe, PipeTransform } from '@angular/core';
import { Cours } from 'src/app/models/cours';

@Pipe({
  name: 'courseFilter'
})
export class CourseFilterPipe implements PipeTransform {
  transform(courses: Cours[], filter: any, searchText: string = ''): Cours[] {
    if (!courses) return [];
    
    return courses.filter(course => {
      const matchCategory = filter.category ? course.categoryID === filter.category : true;
      const matchLevel = filter.level ? course.level === filter.level : true;
      const matchLanguage = filter.language ? course.language === filter.language : true;
      const matchFree = filter.free ? course.isFree : true;
      const matchSearch = searchText ? course.title.toLowerCase().includes(searchText.toLowerCase()) : true;

      return matchCategory && matchLevel && matchLanguage && matchFree && matchSearch;
    });
  }
}
