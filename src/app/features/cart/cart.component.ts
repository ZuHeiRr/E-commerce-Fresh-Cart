import { TranslatePipe } from '@ngx-translate/core';
import { isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, signal, WritableSignal, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart/cart.service';
import { Icart } from '../../core/models/icart.interface';
import { AlertService } from '../../core/services/alert/alert.service';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

@Component({
  selector: 'app-cart',
  imports: [TranslatePipe, RouterLink, SkeletonComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  private readonly alert = inject(AlertService);
  private readonly cartService=inject(CartService)
  private readonly platformId=inject(PLATFORM_ID)
cartData : WritableSignal<Icart>=signal({ products: [] } as unknown as Icart)
  loading = signal(true)

  ngOnInit(): void {
    this.getLoggedUserCart()
    
  }
  getLoggedUserCart(){
    this.loading.set(true)
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartData.set(res.data)
        this.loading.set(false)
      },
      error: (err) => {
        this.loading.set(false)
      },
    });
  }

  async removeProduct(id:string){
    const confirmed = await this.alert.confirm({
      text: 'swal.noRecoverProduct',
      confirmText: 'swal.yesDelete',
    })
    if (!confirmed) return

    this.cartService.removeProduct(id).subscribe({
      next: (res) => {
        this.alert.success('swal.deleted', 'swal.productDeleted')
        this.cartData.set(res.data)
        this.cartService.cartCounter.set(res.numOfCartItems)
      },
      error: () => {
        this.alert.error('swal.error', 'swal.productDeleteFailed')
      },
    });
  }

  updateItemQuntity(id:string,data:number){
    this.cartService.updateItemQuntity(id,{count:data}).subscribe({
      next: (res) => {
        this.cartData.set(res.data)
        this.cartService.cartCounter.set(res.numOfCartItems)
      },
      error: (err) => {
      },
    });
  }

  async clearLoggedUserCart(){
    const confirmed = await this.alert.confirm({
      text: 'swal.noRecoverProduct',
      confirmText: 'swal.yesDelete',
    })
    if (!confirmed) return

    this.cartService.clearUserCart().subscribe({
      next: (res) => {
        // the API answers with a bare "success" message when the cart is cleared
        this.cartData.set({ products: [] } as unknown as Icart)
        this.cartService.cartCounter.set(0)
      },
      error: () => {
        this.alert.error('swal.error', 'swal.productDeleteFailed')
      },
    });
  }
}
