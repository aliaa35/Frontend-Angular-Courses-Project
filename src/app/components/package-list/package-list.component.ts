import { Component, OnInit } from '@angular/core';
import { CoursesService } from 'src/app/service/courses.service';
import { Router } from '@angular/router';
import { PackageService } from 'src/app/service/package.service';
import { Package } from 'src/app/models/package';

@Component({
  selector: 'app-package-list',
  templateUrl: './package-list.component.html',
  styleUrls: ['./package-list.component.css']
})
export class PackageListComponent implements OnInit {
  packages: Package[] = [];

  constructor(private packageService: PackageService, private router: Router) {}

  ngOnInit(): void {
    this.packageService.getPackages().subscribe({
      next: (data: Package[]) => {
        this.packages = data;
      },
      error: (err) => {
        console.error('❌ Error fetching packages:', err);
      }
    });
  }

  goToDetails(id: string) {
    this.router.navigate(['/package-details', id]);
  }
}


