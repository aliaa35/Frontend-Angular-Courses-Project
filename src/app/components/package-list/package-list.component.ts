import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PackageService } from 'src/app/service/package.service';


@Component({
  selector: 'app-package-list',
  templateUrl: './package-list.component.html',
  styleUrls: ['./package-list.component.css']
})
export class PackageListComponent implements OnInit {

  packages: any[] = [];
  loading: boolean = true;

  constructor(private packageService: PackageService,private router: Router) { }
  
  ngOnInit(): void {
    this.packageService.getPackages().subscribe({
      next: (data) => {
        this.packages = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching packages:', err);
        this.loading = false;
      }
    });
  }

  getCourseById(id: string) {
    this.router.navigate(['/course-details', id]);
  }
}

