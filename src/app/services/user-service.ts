import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  myHttp = inject(HttpClient);
  baseUrl = 'https://route-posts.routemisr.com';

  uploadUserPhoto(userPhoto: File): Observable<any> {
    const formData = new FormData();
    formData.append('photo', userPhoto);

    return this.myHttp.put(`${this.baseUrl}/users/upload-photo`, formData, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
  
  deleteUserCover():Observable<any>{
    return this.myHttp.delete(`${this.baseUrl}/users/cover`,{
      headers:{
        token:localStorage.getItem('userToken') as string
      }
    });
  }
  uploadUserCover(userPhoto: File): Observable<any> {
    const formData = new FormData();
    formData.append('cover', userPhoto);

    return this.myHttp.put(`${this.baseUrl}/users/upload-cover`, formData, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  getUserDetails(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/users/profile-data`, {
      headers: { token: localStorage.getItem('userToken') as string },
    });
  }
  getUserPosts(userId: string): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/users/${userId}/posts`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
  getUserBookmarks(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/users/bookmarks`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
  getNotifications(filter: 'all' | 'unread'): Observable<any> {
    let url = `${this.baseUrl}/notifications`;

    if (filter === 'unread') {
      url += '?unread=false';
    }

    return this.myHttp.get(url, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
  getUserNotificationsCount(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/notifications/unread-count`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
  markAsRead(notificationId: string): Observable<any> {
    return this.myHttp.patch(
      `${this.baseUrl}/notifications/${notificationId}/read`,
      null,
      { headers: { token: localStorage.getItem('userToken') as string } },
    );
  }
  markAllAsRead(): Observable<any> {
    return this.myHttp.patch(`${this.baseUrl}/notifications/read-all`, null, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
  getUserProfile(userId: string): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/users/${userId}/profile`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }
}
