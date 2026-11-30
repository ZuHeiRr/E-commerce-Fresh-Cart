import { TranslateService } from '@ngx-translate/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CartService } from './../../core/services/cart/cart.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

import { ProductsService } from '../../core/services/products/products.service';
import { IProduct } from '../../core/models/iproduct.interface';
import { ToastrService } from 'ngx-toastr';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

@Component({
  selector: 'app-product-details',
  imports: [TranslatePipe, RouterOutlet, RouterLink, RouterLinkActive, SkeletonComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  private readonly translate = inject(TranslateService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
    private readonly cartService =inject(CartService)


  singleProduct = signal<IProduct | null>(null);
  loading = signal(true);

  mainImage = signal('');
  previousImage = signal<string | null>(null);

  slideDirection = signal<'next' | 'prev'>('next');

  productId = signal('');

  private slideTimer: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    this.readDataFromUrl();
  }

  readDataFromUrl() {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.productId.set(params.get('id') || '');
      this.getSingleProduct();
    });
  }

  getSingleProduct() {
    this.loading.set(true);
    this.productsService.getSingleProduct(this.productId()).subscribe({
      next: (response) => {
        this.singleProduct.set(response.data);
        this.productsService.currentProduct.set(response.data);
        this.mainImage.set(response.data.imageCover);
        this.previousImage.set(null);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error fetching product details:', error);
        this.loading.set(false);
      },
    });
  }

  changeMainImg(url: string) {
    const currentImage = this.mainImage() || this.singleProduct()?.imageCover || '';

    if (url === currentImage) return;

    const images = this.singleProduct()?.images ?? [];

    const currentIndex = images.indexOf(currentImage);
    const nextIndex = images.indexOf(url);

    this.slideDirection.set(nextIndex > currentIndex ? 'next' : 'prev');

    this.previousImage.set(currentImage);
    this.mainImage.set(url);

    clearTimeout(this.slideTimer);

    this.slideTimer = setTimeout(() => {
      this.previousImage.set(null);
    }, 400);
  }
  
 
  private readonly CartService =inject(CartService)
  private readonly toastr =inject(ToastrService)

  addToCart(id:string){
    
    this.cartService.addToCart({"productId":id}).subscribe({
      next:(res)=>{
          this.toastr.success(res.message, this.translate.instant('toast.cartTitle'));
          this.cartService.cartCounter.set(res.numOfCartItems)
        
      },
      error:(err)=>{
        
      }
    })
  }
}
