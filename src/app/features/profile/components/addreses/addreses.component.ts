
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { SkeletonComponent } from '../../../../shared/skeleton/skeleton.component';
import { Component, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ToastrService } from 'ngx-toastr';
import { AlertService } from '../../../../core/services/alert/alert.service';
import { AddressService } from '../../../../core/services/address/address.service';

@Component({
  selector: 'app-addreses',
  imports: [TranslatePipe, ReactiveFormsModule, SkeletonComponent],
  templateUrl: './addreses.component.html',
  styleUrl: './addreses.component.css',
})
export class AddresesComponent implements OnInit {
  private readonly translate = inject(TranslateService);
  readonly addressService = inject(AddressService);

  private readonly fb = inject(FormBuilder);
  private readonly toastr = inject(ToastrService);
  private readonly alert = inject(AlertService);

  loading = signal(true);
  submitting = signal(false);
  showForm = signal(false);
  deletingId = signal<string | null>(null);

  addressForm = this.fb.group({
    name: ['', [Validators.required]],
    details: ['', [Validators.required]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)],
    ],
    city: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.getAddresses();
  }

  getAddresses(): void {
    this.loading.set(true);

    this.addressService.getLoggedUserAddresses().subscribe({
      next: () => {
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
      },
    });
  }

  addAddress(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    this.addressService.addAddress(this.addressForm.value as any).subscribe({
      next: () => {
        this.toastr.success(this.translate.instant('toast.addressAdded'));

        this.addressForm.reset();
        this.showForm.set(false);
        this.submitting.set(false);

        this.getAddresses();
      },
      error: (error) => {

        this.toastr.error(this.translate.instant('toast.addressFailed'));
        this.submitting.set(false);
      },
    });
  }
  async deleteAddress(id: string): Promise<void> {
    const confirmed = await this.alert.confirm({
      text: 'swal.noRecoverAddress',
      confirmText: 'swal.yesDelete',
    });
    if (!confirmed) return;

    this.deletingId.set(id);

    this.addressService.removeAddress(id).subscribe({
      next: () => {
        this.alert.success('swal.deleted', 'swal.addressDeleted');

        this.deletingId.set(null);
        this.getAddresses();
      },
      error: (error) => {

        this.alert.error('swal.error', 'swal.addressDeleteFailed');

        this.deletingId.set(null);
      },
    });
  }
}
