import { TranslatePipe } from '@ngx-translate/core';
import { Component, inject } from '@angular/core';
import { ProductsService } from '../../../../core/services/products/products.service';

@Component({
  selector: 'app-product-details-tap',
  imports: [TranslatePipe],
  templateUrl: './product-details-tap.component.html',
  styleUrl: './product-details-tap.component.css',
})
export class ProductDetailsTapComponent {
  /** The product loaded by the parent page (product-details). */
  readonly product = inject(ProductsService).currentProduct;
}
