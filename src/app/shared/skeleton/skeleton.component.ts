import { Component, computed, input } from '@angular/core';

export type SkeletonType =
  | 'products'
  | 'categories'
  | 'brands'
  | 'subcategories'
  | 'orders'
  | 'addresses'
  | 'cart'
  | 'checkout'
  | 'product-details'
  | 'category-header';

/**
 * Reusable loading placeholder (pulse animation) shown while a page is waiting for its data.
 *
 * Usage: <app-skeleton type="products" [count]="10" />
 */
@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
  host: { role: 'status', 'aria-busy': 'true', 'aria-live': 'polite' },
})
export class SkeletonComponent {
  readonly type = input.required<SkeletonType>();
  readonly count = input(8);

  readonly items = computed(() => Array.from({ length: this.count() }, (_, i) => i));
}
