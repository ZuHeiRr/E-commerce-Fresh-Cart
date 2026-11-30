import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'freshCart - Home',
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/brands.component').then((m) => m.BrandsComponent),
    title: 'freshCart - Brands',
  },
  {
    path: 'cart',canActivate:[authGuard],
    loadComponent: () => import('./features/cart/cart.component').then((m) => m.CartComponent),
    title: 'freshCart - Cart',
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then((m) => m.CategoriesComponent),
    title: 'freshCart - Categories',
  },
  {
    path: 'categories/:id',
    loadComponent: () =>
      import('./features/categories/components/single-category/single-category.component').then(
        (m) => m.SingleCategoryComponent,
      ),
    title: 'freshCart - Categories',
  },
  {
    // old stub page - the change-password form lives in the account settings
    path: 'change-pass',
    redirectTo: 'profile/settings',
    pathMatch: 'full',
  },
  {
    path: 'checkout',canActivate:[authGuard],
    loadComponent: () =>
      import('./features/checkout/checkout.component').then((m) => m.CheckoutComponent),
    title: 'freshCart - Checkout',
  },
  {
    path: 'forget-pass',
    loadComponent: () =>
      import('./features/forget-pass/forget-pass.component').then((m) => m.ForgetPassComponent),
    title: 'freshCart - Forget Password',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/login/login.component').then((m) => m.LoginComponent),
    title: 'freshCart - Login',
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register.component').then((m) => m.RegisterComponent),
    title: 'freshCart - Register',
  },
  {
    path: 'allOrders',canActivate:[authGuard],
    loadComponent: () =>
      import('./features/all-orders/all-orders.component').then((m) => m.AllOrdersComponent),
    title: 'freshCart - AllOrders',
  },
  {
  path: 'product-details/:id',
  loadComponent: () =>
    import('./features/product-details/product-details.component').then(
      (m) => m.ProductDetailsComponent,
    ),
  title: 'freshCart - Product Details',
  children: [
     {
    path: '',
    redirectTo: 'product-details-tab',
    pathMatch: 'full',
  },
    {
      path: 'product-details-tab',
      loadComponent: () =>
        import('./features/product-details/components/product-details-tap/product-details-tap.component').then(
          (m) => m.ProductDetailsTapComponent,
        ),
      
    },
    {
      path: 'reviews',
      loadComponent: () =>
        import('./features/product-details/components/reviews-tap/reviews-tap.component').then(
          (m) => m.ReviewsTapComponent,
        ),
     
    },
    {
      path: 'shipping-return',
      loadComponent: () =>
        import('./features/product-details/components/shipping-returns-tap/shipping-returns-tap.component').then(
          (m) => m.ShippingReturnsTapComponent,
        ),
    },
  ],
},
  {
    path: 'shop',
    loadComponent: () => import('./features/shop/shop.component').then((m) => m.ShopComponent),
    title: 'freshCart - Shop',
  },
  {
    path: 'wishlist',canActivate:[authGuard],
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then((m) => m.WishlistComponent),
    title: 'freshCart - Wishlist',
  },
  {
    // old standalone page - addresses now live inside the account area
    path: 'address',
    redirectTo: 'profile/addresses',
    pathMatch: 'full',
  },
  {
    path: 'profile',canActivate:[authGuard],
    loadComponent: () =>
      import('./features/profile/profile.component').then((m) => m.ProfileComponent),
    title: 'freshCart - profile',
    children: [
     {
    path: '',
    redirectTo: 'settings',
    pathMatch: 'full',
  },
    {
      path: 'settings',
      loadComponent: () =>
        import('./features/profile/components/settings/settings.component').then(
          (m) => m.SettingsComponent,
        ),
      
    },
    {
      path: 'addresses',
      loadComponent: () =>
        import('./features/profile/components/addreses/addreses.component').then(
          (m) => m.AddresesComponent,
        ),
      
    },
  
  ]
    
  },

  {
    path: 'contact',
    data: { page: 'contact' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Contact Us',
  },
  {
    path: 'help',
    data: { page: 'help' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Help Center',
  },
  {
    path: 'shipping',
    data: { page: 'shipping' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Shipping Info',
  },
  {
    path: 'returns',
    data: { page: 'returns' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Returns & Refunds',
  },
  {
    path: 'track-order',
    data: { page: 'track-order' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Track Order',
  },
  {
    path: 'privacy',
    data: { page: 'privacy' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Privacy Policy',
  },
  {
    path: 'terms',
    data: { page: 'terms' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Terms of Service',
  },
  {
    path: 'cookies',
    data: { page: 'cookies' },
    loadComponent: () =>
      import('./features/info-page/info-page.component').then((m) => m.InfoPageComponent),
    title: 'freshCart - Cookie Policy',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'freshCart - Not Found',
  },
];
