import { TranslateService } from '@ngx-translate/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Component, computed, DestroyRef, HostListener, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { CartService } from '../../../core/services/cart/cart.service';
import { isPlatformBrowser } from '@angular/common';
import { AuthServiceService } from '../../../core/auth/services/authService/auth-service.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { CategoriesService } from '../../../core/services/categories/categories.service';
import { ICategory } from '../../../core/models/icategory.interface';
import { AlertService } from '../../../core/services/alert/alert.service';
import { CustomTranslationService } from '../../../core/services/customTranslation/custom-translation.service';

@Component({
  selector: 'app-navbar',
  imports: [TranslatePipe, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {
  private readonly translate = inject(TranslateService);
  private readonly cartService=inject(CartService)
  readonly wishlistService = inject(WishlistService);
  private readonly authServiceService=inject(AuthServiceService)
  private readonly router=inject(Router)
  private readonly platformId=inject(PLATFORM_ID)
  readonly categoriesService = inject(CategoriesService);
  readonly mytranslation = inject(CustomTranslationService);
  private readonly alert = inject(AlertService);
  private readonly destroyRef = inject(DestroyRef);

  /** Text shown in the search boxes (desktop + mobile). Kept in sync with ?keyword= on /shop. */
  searchTerm = signal('');
  userName = signal('');
  userEmail = signal('');


  numOfCartItems=computed(()=>this.cartService.cartCounter())
  // properties
  numOfWishListItems=signal(0)
  allCategories: WritableSignal<ICategory[]> = signal([]);

  
  isSidebarOpen = signal<boolean>(false);
  isMenuOpen = signal(false);
  // isProfileMenuOpen = signal<boolean>(false);
  islogged=computed(()=>this.authServiceService.islogged())
  language=signal("en")
  
  ngOnInit(): void {
    if(isPlatformBrowser(this.platformId)){
      if (localStorage.getItem("ecommToken")) {
        this.authServiceService.islogged.set(true)
        this.getLoggedUserCart()
        this.loadUser()
      }
    }
    this.getAllCategories()
    this.keepSearchBoxInSync()
  }

  /** Reads the logged user (saved at login) so the account menu shows the real name/email. */
  private loadUser() {
    if (!isPlatformBrowser(this.platformId)) return
    try {
      const user = JSON.parse(localStorage.getItem('ecommUser') || '{}')
      this.userName.set(user.name || '')
      this.userEmail.set(user.email || '')
    } catch {
      /* corrupted storage: keep the menu empty */
    }
  }

  /** The search box shows the current keyword on /shop and is emptied on any other page. */
  private keepSearchBoxInSync() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((e) => {
        const tree = this.router.parseUrl(e.urlAfterRedirects)
        const onShop = tree.root.children['primary']?.segments[0]?.path === 'shop'
        this.searchTerm.set(onShop ? (tree.queryParams['keyword'] ?? '') : '')
        this.loadUser()
      })
  }
  getLoggedUserCart(){
     this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
         this.cartService.cartCounter.set(res.numOfCartItems)

       
      },
      error: (err) => {
       
      },
    });
  }
  async logOut() {
    const confirmed = await this.alert.confirm({
      text: 'swal.logoutText',
      confirmText: 'swal.yesLogout',
    })
    if (!confirmed) return

    localStorage.removeItem("ecommToken");
    localStorage.removeItem("ecommUser");
    this.authServiceService.islogged.set(false);
    this.cartService.cartCounter.set(0)
    this.isMenuOpen.set(false)
    this.isSidebarOpen.set(false)

    this.router.navigate(['/login']);
    this.alert.success('swal.loggedOut', 'swal.loggedOutText')
  }
   getAllCategories() {
    this.categoriesService.getAllCategories().subscribe({
      next: (response) => {
        this.allCategories.set(response.data);
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

search(keyword: string) {
  const term = keyword.trim()
  this.searchTerm.set(term)
  this.isSidebarOpen.set(false)

  // Works from ANY page: always goes to the shop, which filters the products by name.
  // (queryParams replace the old ones, so an old brand/category filter does not stick.)
  this.router.navigate(['/shop'], {
    queryParams: { keyword: term || null },
  });
}

changeLanguage(){
  const next = this.translate.getCurrentLang() === 'ar' ? 'en' : 'ar'
  this.language.set(next)
  this.mytranslation.changeLang(next)
}

toggleMenu() {
  this.isMenuOpen.update(value => !value);
}

@HostListener('document:click', ['$event'])
closeMenu(event: MouseEvent) {
  const target = event.target as HTMLElement;

  if (!target.closest('.menu-container')) {
    this.isMenuOpen.set(false);
  }
}
}
