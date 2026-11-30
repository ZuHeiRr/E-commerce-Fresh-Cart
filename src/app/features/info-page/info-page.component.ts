import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { map } from 'rxjs';
import { AlertService } from '../../core/services/alert/alert.service';

/** Content pages that share one layout. Texts live in i18n under `info.<page>.*` (s1Title, s1Text...). */
const PAGES: Record<string, { icon: string; sections: number }> = {
  help: { icon: 'fa-circle-question', sections: 4 },
  shipping: { icon: 'fa-truck-fast', sections: 4 },
  returns: { icon: 'fa-rotate-left', sections: 4 },
  'track-order': { icon: 'fa-location-dot', sections: 3 },
  privacy: { icon: 'fa-user-shield', sections: 5 },
  terms: { icon: 'fa-file-contract', sections: 5 },
  cookies: { icon: 'fa-cookie-bite', sections: 4 },
  contact: { icon: 'fa-headset', sections: 0 },
};

@Component({
  selector: 'app-info-page',
  imports: [TranslatePipe, RouterLink, ReactiveFormsModule],
  templateUrl: './info-page.component.html',
})
export class InfoPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly alert = inject(AlertService);

  /** Key of the page, set in the route `data` (e.g. { page: 'help' }). */
  readonly page = toSignal(this.route.data.pipe(map((d) => (d['page'] as string) ?? 'help')), {
    initialValue: 'help',
  });

  readonly config = computed(() => PAGES[this.page()] ?? PAGES['help']);
  readonly sections = computed(() => Array.from({ length: this.config().sections }, (_, i) => i + 1));

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  sendMessage(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    // There is no backend endpoint for support messages in this demo project.
    this.contactForm.reset();
    this.alert.success('info.contact.sent', 'info.contact.sentText');
  }
}
