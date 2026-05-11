import { RouterOutlet } from '@angular/router';
import { Component,  } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-register-page',
  imports: [RouterOutlet,TranslatePipe],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {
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
