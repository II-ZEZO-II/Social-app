import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ResetPassword {
  myHttp = inject(HttpClient);
  baseUrl = 'https://route-posts.routemisr.com';

  resetUserPassword(body: {
    password: string;
    newPassword: string;
  }): Observable<any> {
    return this.myHttp.patch(`${this.baseUrl}/users/change-password`, body, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
}
