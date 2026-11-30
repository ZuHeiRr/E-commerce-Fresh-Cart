import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';

/** How long (ms) an informational alert stays on screen before it closes by itself. */
const AUTO_CLOSE_MS = 2200;
const AUTO_CLOSE_ERROR_MS = 3200;

/**
 * One place for every SweetAlert in the app.
 *
 * - success / error / info / warning  -> close automatically (no button, progress bar).
 * - confirm                            -> needs the user's decision (e.g. delete), stays until answered.
 *
 * Titles/texts can be translation keys (they are translated here) or plain text
 * (e.g. a message coming from the API) - plain text is returned untouched by ngx-translate.
 */
@Injectable({ providedIn: 'root' })
export class AlertService {
  private readonly translate = inject(TranslateService);

  success(title: string, text?: string, ms: number = AUTO_CLOSE_MS) {
    return this.toast('success', title, text, ms);
  }

  error(title: string, text?: string, ms: number = AUTO_CLOSE_ERROR_MS) {
    return this.toast('error', title, text, ms);
  }

  info(title: string, text?: string, ms: number = AUTO_CLOSE_MS) {
    return this.toast('info', title, text, ms);
  }

  warning(title: string, text?: string, ms: number = AUTO_CLOSE_ERROR_MS) {
    return this.toast('warning', title, text, ms);
  }

  /** Asks the user to confirm a destructive action. Resolves `true` only when confirmed. */
  async confirm(options: {
    title?: string;
    text: string;
    confirmText: string;
    cancelText?: string;
    danger?: boolean;
  }): Promise<boolean> {
    const result = await Swal.fire({
      title: this.t(options.title ?? 'swal.confirmTitle'),
      text: this.t(options.text),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: options.danger === false ? '#16a34a' : '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: this.t(options.confirmText),
      cancelButtonText: this.t(options.cancelText ?? 'swal.cancel'),
      reverseButtons: true,
      focusCancel: true,
    });
    return result.isConfirmed;
  }

  private toast(icon: SweetAlertIcon, title: string, text: string | undefined, ms: number) {
    return Swal.fire({
      icon,
      title: this.t(title),
      text: text ? this.t(text) : undefined,
      timer: ms,
      timerProgressBar: true,
      showConfirmButton: false,
      allowOutsideClick: true,
    });
  }

  private t(value: string): string {
    return value ? this.translate.instant(value) : value;
  }
}
