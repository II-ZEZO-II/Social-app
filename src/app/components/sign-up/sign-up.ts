import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgClass } from '@angular/common';
import { Auth } from '../../services/auth';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule, NgClass,TranslatePipe],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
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

  isDarkMode: boolean = false;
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

  logInForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[^\s]{8,20}$/,
      ),
    ]),
  });

  signUpForm = new FormGroup(
    {
      name: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
      ]),
      username: new FormControl(''),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[^\s]{8,20}$/,
        ),
      ]),
      rePassword: new FormControl('', [Validators.required]),
      dateOfBirth: new FormControl('', [Validators.required]),
      gender: new FormControl('', [Validators.required]),
    },
    { validators: this.confirmPass },
  );

  confirmPass(group: AbstractControl) {
    let pass = group.get('password')?.value;
    let rePass = group.get('rePassword')?.value;
    if (pass == rePass) {
      return null;
    } else {
      return { misMatch: true };
    }
  }

  registration = inject(Auth);
  successToast = false;
  errorToast = false;
  loading = false;
  message = '';
  router = inject(Router);
  createAcc() {
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched();
      return;
    } else {
      this.loading = true;
      this.registration.register(this.signUpForm.value).subscribe({
        next: (res) => {
          console.log(res);
          this.successToast = true;
          this.errorToast = false;
          this.loading = false;
          this.signUpForm.reset();
          setTimeout(() => {
            this.successToast = false;
            this.router.navigate(['/register/login']);
          }, 3000);
        },
        error: (err) => {
          this.errorToast = true;
          this.successToast = false;
          this.message = err.error.message;
          this.loading = false;
          this.signUpForm.reset();
          setTimeout(() => {
            this.errorToast = false;
          }, 3000);
        },
      });
    }
  }
}