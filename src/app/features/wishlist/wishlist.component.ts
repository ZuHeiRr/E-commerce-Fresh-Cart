import { TranslatePipe } from '@ngx-translate/core';
import { Component, inject, OnInit, signal } from '@angular/core';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { WishlistService } from '../../core/services/wishlist/wishlist.service';

@Component({
  selector: 'app-wishlist',
  imports: [TranslatePipe, SkeletonComponent],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent implements OnInit {

  readonly wishlistService = inject(WishlistService);
  loading = signal(true);

  ngOnInit(): void {
    this.getLoggedUserWishlist();
  }

  getLoggedUserWishlist() {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
      },
    });
  }

  removeFromWishlist(id: string) {
    this.wishlistService.removeFromWishlist(id).subscribe({
      next: (res) => {
      },
      error: (err) => {
      },
    });
  }

}