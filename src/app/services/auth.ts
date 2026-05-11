import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  myHttp = inject(HttpClient);

  register(form:any):Observable<any> {
    return this.myHttp.post('https://route-posts.routemisr.com/users/signup',form);
  }
}
