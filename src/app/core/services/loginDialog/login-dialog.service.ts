import { TranslateService } from '@ngx-translate/core';
import { Injectable, Injector, inject } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class LoginDialogService {
  // resolved lazily: the HTTP interceptor injects this service, and TranslateService's
  // loader needs HttpClient -> injecting it eagerly would create a circular dependency
  private readonly injector = inject(Injector);

  showLoginPopup() {
    const translate = this.injector.get(TranslateService);
    return Swal.fire({
      icon: 'warning',
      title: translate.instant('swal.loginRequired'),
      text: translate.instant('swal.loginFirst'),
      showCancelButton: true,
      confirmButtonText: translate.instant('swal.login'),
      cancelButtonText: translate.instant('swal.cancel'),
      confirmButtonColor: '#2563eb',
      cancelButtonColor: '#6b7280',
      reverseButtons: true,
      allowOutsideClick: false,
    });
  }
}