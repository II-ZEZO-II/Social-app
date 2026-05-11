import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GetSuggestions {
  baseUrl = 'https://route-posts.routemisr.com';
  myHttp = inject(HttpClient);
  limit:number = 5;
  getFriendsSuggestion(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/users/suggestions?limit=${this.limit}`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  follow(id: string): Observable<any> {
    return this.myHttp.put(`${this.baseUrl}/users/${id}/follow`,null,{
      headers:{
        token:localStorage.getItem('userToken') as string
      }
    });
  }

  viewMore(numb:number){
    this.limit = this.limit + numb;
  }
}
