import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageService } from 'src/app/service/package.service';

@Component({
  selector: 'app-package-detials',
  templateUrl: './package-detials.component.html',
  styleUrls: ['./package-detials.component.css']
})
export class PackageDetialsComponent implements OnInit {

  packageId: string = '';
  packageData: any;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private packageService: PackageService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // جلب الـ ID من الرابط
    this.packageId = this.route.snapshot.paramMap.get('id') || '';

    // جلب بيانات الباكدج
    this.packageService.getPackageById(this.packageId).subscribe({
      next: (data) => {
        this.packageData = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching package details:', err);
        this.loading = false;
      }
    });
  }

  goToCourse(id: string) {
    this.router.navigate(['/course-details', id]);
  }
}
