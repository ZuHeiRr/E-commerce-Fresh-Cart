import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { jwtDecode } from 'jwt-decode';
import { AuthServiceService } from '../../../../core/auth/services/authService/auth-service.service';
import { AlertService } from '../../../../core/services/alert/alert.service';

type ProfileField = 'name' | 'email' | 'phone';

@Component({
  selector: 'app-settings',
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css',
})
export class SettingsComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthServiceService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly alert = inject(AlertService);

  userId = signal('');
  userRole = signal('user');

  submitted = false;
  saving = false;
  changingPassword = false;

  // الحقل الذي يتم تعديله حاليًا
  editingField: ProfileField | null = null;

  // الاحتفاظ ببيانات المستخدم الأصلية
  originalUser: any = {};

  ngOnInit(): void {
    this.getUserId();
    this.loadUserData();
  }

  getUserId() {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('ecommToken');

      if (token) {
        const decoded = jwtDecode<{ id?: string; role?: string }>(token);

        if (decoded.id) {
          this.userId.set(decoded.id);
        }

        if (decoded.role) {
          this.userRole.set(decoded.role);
        }
      }
    }
  }

  // تحميل بيانات المستخدم من localStorage
  loadUserData() {
    if (isPlatformBrowser(this.platformId)) {
      const userData = JSON.parse(localStorage.getItem('ecommUser') || '{}');

      this.originalUser = { ...userData };

      this.profileForm.patchValue({
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || '',
      });
    }
  }

  profileForm = this.fb.group({
    name: ['', [Validators.minLength(3)]],
    email: ['', [Validators.email]],
    phone: ['', [Validators.pattern(/^01[0125][0-9]{8}$/)]],
  });

  // فتح وضع التعديل لحقل معين
  editField(field: ProfileField) {
    this.editingField = field;

    const control = this.profileForm.get(field);

    control?.setValue(this.originalUser[field] || '');
    control?.markAsPristine();
    control?.markAsUntouched();
  }

  // إلغاء التعديل واسترجاع القيمة الأصلية
  cancelEdit() {
    if (!this.editingField) return;

    const field = this.editingField;

    this.profileForm.get(field)?.reset(this.originalUser[field] || '');

    this.editingField = null;
  }

  // حفظ تعديل حقل واحد فقط
  saveUserData() {
    if (!this.editingField) return;

    const field = this.editingField;
    const control = this.profileForm.get(field);

    if (!control) return;

    if (control.invalid) {
      control.markAsTouched();
      return;
    }

    const value = control.value?.trim() || '';

    // لو المستخدم لم يغير القيمة
    if (!control.dirty) {
      this.editingField = null;
      return;
    }

    // منع إرسال قيمة فارغة
    if (!value) {
      this.cancelEdit();
      return;
    }

    this.saving = true;
    this.authService.updateLoggedUserData({ [field]: value }).subscribe({
      next: (res) => {
        this.saving = false;

        // تحديث بيانات المستخدم مع الحفاظ على البيانات القديمة
        const oldUser = JSON.parse(localStorage.getItem('ecommUser') || '{}');

        const updatedUser = {
          ...oldUser,
          ...res.user,
          [field]: value,
        };

        localStorage.setItem('ecommUser', JSON.stringify(updatedUser));

        this.originalUser = { ...updatedUser };

        control.setValue(value);
        control.markAsPristine();

        this.editingField = null;

        this.alert.success('settings.profileUpdated', 'settings.profileUpdatedText');
      },

      error: (err) => {
        this.saving = false;

        this.alert.error('settings.updateFailed', err.error?.errors?.msg || 'toast.wentWrong');
      },
    });
  }

  // Password Match Validator
  checkPasswordMatch() {
    return (control: AbstractControl) => {
      const password = control.get('password')?.value;
      const rePassword = control.get('rePassword')?.value;

      return password === rePassword ? null : { passwordMismatch: true };
    };
  }

  changePasswordForm = this.fb.group(
    {
      currentPassword: ['', [Validators.required]],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/),
        ],
      ],

      rePassword: ['', [Validators.required]],
    },
    {
      validators: this.checkPasswordMatch(),
      updateOn: 'submit',
    },
  );

  changePassword() {
    this.submitted = true;

    if (this.changePasswordForm.invalid) {
      return;
    }

    this.changingPassword = true;
    this.authService.changeLoggedUserPass(this.changePasswordForm.value).subscribe({
      next: (res) => {
        this.changingPassword = false;

        localStorage.setItem('ecommToken', res.token);
        localStorage.setItem('ecommUser', JSON.stringify(res.user));

        this.changePasswordForm.reset();
        this.submitted = false;

        this.alert.success('settings.passwordChanged', 'settings.passwordChangedText');
      },

      error: (err) => {
        this.changingPassword = false;

        this.alert.error('settings.changeFailed', err.error?.errors?.msg || 'toast.wentWrong');
      },
    });
  }
}
