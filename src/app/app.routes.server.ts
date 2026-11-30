import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Routes with a dynamic :id cannot be prerendered at build time (we don't know the ids),
  // so they are rendered on request instead.
  {
    path: 'categories/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: 'product-details/:id/**',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
