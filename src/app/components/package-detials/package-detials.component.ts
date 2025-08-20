import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PackageService } from 'src/app/service/package.service';

@Component({
  selector: 'app-package-details',
  templateUrl: './package-detials.component.html',
  styleUrls: ['./package-detials.component.css']
})
export class PackageDetailsComponent implements OnInit {
  packageId!: string;
  package: any;

  constructor(
    private route: ActivatedRoute,
    private packageService: PackageService
  ) {}

  ngOnInit(): void {
    this.packageId = this.route.snapshot.paramMap.get('id')!;
    this.packageService.getPackageById(this.packageId).subscribe((res: any) => {
      this.package = res;
    });
  }
}


