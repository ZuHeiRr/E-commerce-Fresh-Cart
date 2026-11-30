import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  OnInit,
  computed,
  signal,
  WritableSignal,
} from '@angular/core';
import { CategoriesService } from '../../core/services/categories/categories.service';
import { ICategory } from '../../core/models/icategory.interface';
import { ProductsService } from '../../core/services/products/products.service';
import { IProduct } from '../../core/models/iproduct.interface';
import { Router, RouterLink } from '@angular/router';
import { CategoryCartComponent } from './components/category-cart/category-cart/category-cart.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { ProductCartComponent } from './components/product-cart/product-cart/product-cart.component';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe, CategoryCartComponent, ProductCartComponent, RouterLink, SkeletonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomeComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  private readonly productsService = inject(ProductsService);
  private readonly router = inject(Router);
  private readonly translate = inject(TranslateService);

  // Swiper reads the page direction only once, when it initialises.
  // Changing this value re-creates <swiper-container> (see the @for in the template)
  // so it re-initialises with the new direction.
  readonly swiperDir = computed(() => (this.translate.currentLang() === 'ar' ? 'rtl' : 'ltr'));

  categoriesList: WritableSignal<ICategory[]> = signal([]);
  productsList: WritableSignal<IProduct[]> = signal([]);
  categoriesLoading = signal(true);
  productsLoading = signal(true);
  ngOnInit(): void {
    this.getAllCategories();
    this.getAllProducts();
  }
  getAllCategories() {
    this.categoriesService.getAllCategories().subscribe({
      next: (response) => {
        this.categoriesList.set(response.data);
        this.categoriesLoading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.categoriesLoading.set(false);
      },
    });
  }

  getAllProducts() {
    this.productsService.getAllProducts().subscribe({
      next: (response) => {
        this.productsList.set(response.data);
        this.productsLoading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.productsLoading.set(false);
      },
    });
  }
}
