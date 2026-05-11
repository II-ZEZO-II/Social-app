import { Router, RouterOutlet } from '@angular/router';
import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Login } from '../../services/login';
import { NgClass } from '@angular/common';
import { UserService } from '../../services/user-service';
import { TranslatePipe } from '@ngx-translate/core';
import { TranslateService } from '@ngx-translate/core';

export interface User {
  _id: string;
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  photo: string;
  cover: string;
  bookmarks: string[];
  followers: string[];
  following: string[];
  createdAt: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
  id: string;
}

@Component({
  selector: 'app-log-in',
  imports: [ReactiveFormsModule, NgClass, TranslatePipe],
  templateUrl: './log-in.html',
  styleUrl: './log-in.css',
})
export class LogIn {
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

  errorToast = false;
  message = '';
  login = inject(Login);
  router = inject(Router);
  userData = inject(UserService);
  loading = false;

  submitLogin(): void {
    if (this.logInForm.invalid) {
      this.logInForm.markAllAsTouched();
      return;
    } else {
      this.loading = true;
      this.login.logIn(this.logInForm.value).subscribe({
        next: (res) => {
          this.loading = false;
          localStorage.setItem('userToken', res.data.token);
          this.router.navigate(['/home/feed/feed']);
          this.userData.getUserDetails().subscribe({
            next: (res) => {
              console.log(res.data.user);
              const userInfo: User = res.data.user;
              localStorage.setItem('userData', JSON.stringify(userInfo));
            },
          });
        },
        error: (err) => {
          this.loading = false;
          this.message = err.error.message;
          this.errorToast = true;
          this.logInForm.reset();
          setTimeout(() => {
            this.errorToast = false;
          }, 3000);
          console.log(err);
        },
      });
    }
  }
}
