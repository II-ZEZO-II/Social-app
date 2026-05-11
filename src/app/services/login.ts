import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Login {
  myHttp = inject(HttpClient);

  logIn(form: any): Observable<any> {
    return this.myHttp.post(
      'https://route-posts.routemisr.com/users/signin',
      form,
    );
  }

  router = inject(Router);
  logOut() {
    setTimeout(() => {
      localStorage.removeItem('userToken');
      localStorage.removeItem('userData');
      this.router.navigate(['/register']);
    }, 1500);
  }
}
