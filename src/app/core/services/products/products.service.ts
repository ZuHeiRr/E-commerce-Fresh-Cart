import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, forkJoin, map, Observable, of, shareReplay, switchMap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { IProduct } from '../../models/iproduct.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly httpClient = inject(HttpClient);

  /** The product currently opened in /product-details (read by its child tabs). */
  readonly currentProduct = signal<IProduct | null>(null);

  /** Every product, loaded once and reused by the search (catalogue is small). */
  private allProducts$?: Observable<IProduct[]>;

  getAllProducts(
    pageNumber: number = 1,
    brandId?: string | null,
    categoryId?: string | null,
  ): Observable<any> {
    let params = new HttpParams().set('page', pageNumber);

    if (brandId && brandId !== 'null') {
      params = params.set('brand', brandId);
    }
    if (categoryId && categoryId !== 'null') {
      params = params.set('category[in]', categoryId);
    }

    return this.httpClient.get(`${environment.baseUrl}/api/v1/products`, { params });
  }

  /**
   * Search products BY NAME (title). Fetches the whole catalogue once (cached) and filters
   * it here, so the match is always on the product name - every typed word must appear in it.
   */
  searchByName(
    keyword: string,
    brandId?: string | null,
    categoryId?: string | null,
  ): Observable<IProduct[]> {
    const words = keyword.toLowerCase().split(/\s+/).filter(Boolean);

    return this.loadEveryProduct().pipe(
      map((products) =>
        products.filter((p) => {
          const title = (p.title ?? '').toLowerCase();
          const matchesName = words.every((w) => title.includes(w));
          const matchesBrand = !brandId || p.brand?._id === brandId;
          const matchesCategory = !categoryId || p.category?._id === categoryId;
          return matchesName && matchesBrand && matchesCategory;
        }),
      ),
    );
  }

  private loadEveryProduct(): Observable<IProduct[]> {
    if (!this.allProducts$) {
      this.allProducts$ = this.getAllProducts(1).pipe(
        switchMap((first: any) => {
          const pages: number = first.metadata?.numberOfPages ?? 1;
          if (pages <= 1) return of([first.data as IProduct[]]);

          const rest = Array.from({ length: pages - 1 }, (_, i) => this.getAllProducts(i + 2));
          return forkJoin(rest).pipe(
            map((responses: any[]) => [first.data, ...responses.map((r) => r.data)] as IProduct[][]),
          );
        }),
        map((chunks) => chunks.flat()),
        // a failed request must not be cached forever
        catchError((err) => {
          this.allProducts$ = undefined;
          throw err;
        }),
        shareReplay(1),
      );
    }
    return this.allProducts$;
  }

  getSingleProduct(id: string): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/api/v1/products/${id}`);
  }
}
