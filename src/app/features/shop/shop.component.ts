import { TranslatePipe } from '@ngx-translate/core';
import { Component, DestroyRef, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { finalize, Subscription } from 'rxjs';
import { ProductsService } from '../../core/services/products/products.service';
import { IProduct } from '../../core/models/iproduct.interface';
import { ProductCartComponent } from '../home/components/product-cart/product-cart/product-cart.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

/** Page size used when the list is a name-search (paginated locally). */
const SEARCH_PAGE_SIZE = 20;

@Component({
  selector: 'app-shop',
  imports: [TranslatePipe, ProductCartComponent, RouterLink, NgxPaginationModule, SkeletonComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  pageSize = signal(0);
  currentPage = signal(1);
  totalItems = signal(0);

  /** Products shown on the current page. */
  allProducts: WritableSignal<IProduct[]> = signal([]);
  loadingSpinner: WritableSignal<boolean> = signal(true);

  brandId: string | null = null;
  categoryId: string | null = null;
  /** Search text (from ?keyword=) - empty when the user is not searching. */
  keyword = signal('');

  /** All the products that matched the name search (only used while searching). */
  private searchResults: IProduct[] = [];
  private request?: Subscription;

  ngOnInit(): void {
    // Runs again every time the query string changes (new search typed in the navbar, brand/category link...)
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.brandId = params.get('brand');
      this.categoryId = params.get('category');
      this.keyword.set((params.get('keyword') ?? '').trim());

      this.load(1);
    });
  }

  private load(pageNumber: number): void {
    // drop the previous in-flight request so a slow old answer can never overwrite a newer one
    this.request?.unsubscribe();
    this.loadingSpinner.set(true);

    this.request = this.keyword() ? this.searchByName(pageNumber) : this.getPage(pageNumber);
  }

  /** Normal browsing: the API paginates for us. */
  private getPage(pageNumber: number): Subscription {
    return this.productsService
      .getAllProducts(pageNumber, this.brandId, this.categoryId)
      .pipe(finalize(() => this.loadingSpinner.set(false)))
      .subscribe({
        next: (response) => {
          this.allProducts.set(response.data);
          this.pageSize.set(response.metadata.limit);
          this.currentPage.set(response.metadata.currentPage);
          this.totalItems.set(response.metadata.numberOfPages * response.metadata.limit);
        },
        error: (error) => {
          this.allProducts.set([]);
        },
      });
  }

  /** Name search: look for the typed words inside the product title, whatever page we are on. */
  private searchByName(pageNumber: number): Subscription {
    return this.productsService
      .searchByName(this.keyword(), this.brandId, this.categoryId)
      .pipe(finalize(() => this.loadingSpinner.set(false)))
      .subscribe({
        next: (results) => {
          this.searchResults = results;
          this.pageSize.set(SEARCH_PAGE_SIZE);
          this.totalItems.set(results.length);
          this.showSearchPage(pageNumber);
        },
        error: (error) => {
          this.searchResults = [];
          this.allProducts.set([]);
          this.totalItems.set(0);
        },
      });
  }

  private showSearchPage(pageNumber: number): void {
    const start = (pageNumber - 1) * SEARCH_PAGE_SIZE;
    this.currentPage.set(pageNumber);
    this.allProducts.set(this.searchResults.slice(start, start + SEARCH_PAGE_SIZE));
  }

  pageChanged(page: number) {
    if (this.keyword()) {
      // results are already in memory
      this.showSearchPage(page);
    } else {
      this.load(page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
