import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PackageService } from 'src/app/service/package.service';
import { CoursesService } from 'src/app/service/courses.service';
import { BaseItem, Package, Cours } from '../../models/cours';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  packageItem: Package | null = null;
  courseItem: Cours | null = null;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private packageService: PackageService,
    private courseService: CoursesService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    
    this.packageService.getPackageById(id).subscribe({
      next: (res) => {
        this.packageItem = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Package not found, try course', err);
        this.courseService.getCourseById(id).subscribe({
          next: (res) => {
            this.courseItem = res;
            this.loading = false;
          },
          error: (err) => {
            console.error('Course not found', err);
            this.loading = false;
          }
        });
      }
    });
  }

  get isPackage(): boolean {
    return !!this.packageItem;
  }

  get isCourse(): boolean {
    return !!this.courseItem;
  }

  get finalPrice(): number {
    if (this.packageItem) {
      const basePrice = this.packageItem.price?.[0] || 0;
      const discount = this.packageItem.discountPercentage || 0;
      return basePrice - (basePrice * discount / 100);
    } else if (this.courseItem) {
      return this.courseItem.isFree ? 0 : this.courseItem.price?.[0] || 0;
    }
    return 0;
  }
}
