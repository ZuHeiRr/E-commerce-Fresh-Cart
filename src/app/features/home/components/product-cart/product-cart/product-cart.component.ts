import { TranslateService } from '@ngx-translate/core';
import { TranslatePipe } from '@ngx-translate/core';

import { Component, inject, input, signal } from '@angular/core';
import { IProduct } from '../../../../../core/models/iproduct.interface';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../../../core/services/wishlist/wishlist.service';

@Component({
  selector: 'app-product-cart',
  imports: [TranslatePipe, NgClass, RouterLink],
  templateUrl: './product-cart.component.html',
  styleUrl: './product-cart.component.css',
})
export class ProductCartComponent {
  private readonly translate = inject(TranslateService);

  product = input<IProduct>({} as IProduct);
  ptroductAdded=signal(false)

  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);

  readonly wishlistService = inject(WishlistService);

  wishlistLoading = signal(false);

  // Toggle Wishlist
 
toggleWishlist(productId: string): void {

  if (this.wishlistLoading()) return;

  this.wishlistLoading.set(true);

  const request = this.wishlistService.isInWishlist(productId)
    ? this.wishlistService.removeFromWishlist(productId)
    : this.wishlistService.addToWishlist(productId);

  request.subscribe({
    next: (res) => {
      this.toastr.info(res.message, this.translate.instant('toast.wishlistTitle'));
      this.wishlistLoading.set(false);
    },
    error: (err) => {
      this.toastr.error(
        err.error?.message || this.translate.instant('toast.wentWrong'),
        this.translate.instant('toast.wishlistTitle')
      );
      this.wishlistLoading.set(false);
    }
  });
}


  // Add To Cart
  addToCart(id: string) {

    this.ptroductAdded.set(true)
    this.cartService.addToCart({ productId: id }).subscribe({

      next: (res) => {

        this.toastr.success(res.message, this.translate.instant('toast.cartTitle'));

        this.cartService.cartCounter.set(res.numOfCartItems);
        this.ptroductAdded.set(false)
      },
      error: (err) => {
      }
    });

  }

}
