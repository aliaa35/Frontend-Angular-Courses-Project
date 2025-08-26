import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Package } from 'src/app/models/package';
import { PackageService } from 'src/app/service/package.service';
import { PaymentService } from 'src/app/service/payment.service';

@Component({
  selector: 'app-package-details',
  templateUrl: './package-details.component.html',
  styleUrls: ['./package-details.component.css']
})
export class PackageDetailsComponent implements OnInit {
  selectedPackage: any;
  packages: Package[] = [];

  constructor(
    private route: ActivatedRoute, 
    private router: Router,
    private paymentService: PaymentService,
    private packageService: PackageService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id'); // id من الـ URL   
    if (id) {
      this.packageService.getPackageById(id).subscribe({
        next: (data: any) => this.selectedPackage = data,
        error: (err: any) => console.error('Error fetching course details', err)
      });
    }
  }
  checkout(){
    
  this.router.navigate(['/checkout', this.selectedPackage._id]);}
}
   






