import { TranslatePipe } from '@ngx-translate/core';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { BrandServiceService } from '../../core/services/barndService/brand-service.service';
import { IBrand } from '../../core/models/ibrand.interface';
import { RouterLink } from '@angular/router';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

@Component({
  selector: 'app-brands',
  imports: [TranslatePipe, RouterLink, SkeletonComponent],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit {
  private readonly brandService = inject(BrandServiceService);
  allBrands: WritableSignal <IBrand[]> = signal([]);
  isLoading = signal(true);
  ngOnInit(): void {
    this.getAllBrands();
  }

  getAllBrands() {
    this.brandService.getAllBrands().subscribe({
      next: (response) => {
        this.allBrands.set(response.data);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.isLoading.set(false);
      },
    });
  }
}
