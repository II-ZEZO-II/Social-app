import { Component, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ResetPassword } from '../../services/reset-password';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { Login } from '../../services/login';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-settings-page',
  imports: [ReactiveFormsModule, NgClass,TranslatePipe],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.css',
})
export class SettingsPage implements OnInit {
  router = inject(Router);
  auth = inject(Login);

  passSettings = inject(ResetPassword);

  loading: boolean = false;
  errorToast = false;
  successToast = false;
  message = '';

  isDarkMode: boolean = false;
  ngOnInit() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
    }
  }

  passwordForm = new FormGroup(
    {
      currentPassword: new FormControl('', [Validators.required]),

      newPassword: new FormControl('', [
        Validators.required,
        Validators.pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[^\s]{8,20}$/,
        ),
      ]),

      confirmPassword: new FormControl('', [Validators.required]),
    },
    { validators: this.confirmPass },
  );

  confirmPass(group: AbstractControl) {
    let pass = group.get('newPassword')?.value;
    let rePass = group.get('confirmPassword')?.value;

    if (pass === rePass) {
      return null;
    } else {
      return { misMatch: true };
    }
  }

  changePassword() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.passSettings
      .resetUserPassword({
        password: this.passwordForm.value.currentPassword!,
        newPassword: this.passwordForm.value.newPassword!,
      })
      .subscribe({
        next: (res) => {
          this.loading = false;
          this.message = 'Password Changed Successfully';
          this.passwordForm.reset();
          this.successToast = true;
          this.auth.logOut();
          setTimeout(() => {
            this.successToast = false;
          }, 3000);
        },
        error: (err) => {
          this.loading = false;
          this.message = err.error?.message;
          this.errorToast = true;
          this.passwordForm.reset();
          setTimeout(() => {
            this.errorToast = false;
          }, 4000);
        },
      });
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }

  lang: string = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';
  constructor(private translate: TranslateService) {}
  toggleLanguage() {
    console.log('test');
    this.lang = this.lang === 'en' ? 'ar' : 'en';
    this.translate.use(this.lang);

    if (this.lang === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
      localStorage.setItem('lang', 'ar');
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
      localStorage.setItem('lang', 'en');
    }
  }
}
