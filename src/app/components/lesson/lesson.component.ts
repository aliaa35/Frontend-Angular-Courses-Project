
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Lesson } from 'src/app/models/lesson';

import { ActivatedRoute } from '@angular/router';
import { LessonService } from 'src/app/service/lesson.service';


@Component({
  selector: 'app-lesson',
  templateUrl: './lesson.component.html',
  styleUrls: ['./lesson.component.css']
})
export class LessonComponent implements OnInit {
  courseContent: Lesson[] = [];
  selectedItem?: Lesson;

  constructor(
    private lessonService: LessonService,
    private sanitizer: DomSanitizer ,  // ✅ Inject DomSanitizer
     private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
  // ✅ جلب courseId من الرابط (Route Parameter)
  const courseId = this.route.snapshot.paramMap.get('id');

  // لو موجود courseId
  if (courseId) {
    // ✅ جلب الدروس الخاصة بالكورس من الخدمة
    this.lessonService.getLessonsByCourseId(courseId).subscribe({
      next: (res) => {
        this.courseContent = res;
        // اختيار أول درس افتراضيًا
        if (res.length > 0) {
          this.selectedItem = res[0];
        }
      },
      error: (err) => {
        console.error(err);
      }
    });
  }}

  getSafeUrl(url: string): SafeResourceUrl {
    const videoId = this.getYoutubeId(url); // استخراج الـ videoId من الرابط
    const esraa= this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoId}`

    );
    console.log(esraa);
    return esraa;
  }

  getYoutubeId(url: string): string | null {
    if (!url) return null;

    const vMatch = url.match(/v=([^&]+)/);
    if (vMatch) return vMatch[1];

    const shortMatch = url.match(/youtu\.be\/([^?]+)/);
    if (shortMatch) return shortMatch[1];

    return null;
  }

  selectItem(item: Lesson) {
    this.selectedItem = item;
  }
}