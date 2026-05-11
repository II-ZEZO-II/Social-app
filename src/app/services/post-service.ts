import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  myHttp = inject(HttpClient);
  baseUrl = 'https://route-posts.routemisr.com';

  postsCount: number = 10;
  getFeeds(): Observable<any> {
    return this.myHttp.get(
      `${this.baseUrl}/posts/feed?only=following&limit=${this.postsCount}`,
      {
        headers: {
          token: localStorage.getItem('userToken') as string,
        },
      },
    );
  }
  getCommunityPosts(): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/posts`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  likeUnlickPosts(postId: string): Observable<any> {
    return this.myHttp.put(`${this.baseUrl}/posts/${postId}/like`, null, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  saveUnsavePosts(postId: string): Observable<any> {
    return this.myHttp.put(`${this.baseUrl}/posts/${postId}/bookmark`, null, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  commentsCount: number = 5;
  getComments(postId: string): Observable<any> {
    return this.myHttp.get(
      `${this.baseUrl}/posts/${postId}/comments?page=1&limit=${this.commentsCount}`,
      {
        headers: {
          token: localStorage.getItem('userToken') as string,
        },
      },
    );
  }
  likeUnlickComment(postId: string, commentId: string): Observable<any> {
    return this.myHttp.put(
      `${this.baseUrl}/posts/${postId}/comments/${commentId}/like`,
      null,
      {
        headers: {
          token: localStorage.getItem('userToken') as string,
        },
      },
    );
  }
  getCommentReplies(postId: string, commentId: string): Observable<any> {
    return this.myHttp.get(
      `${this.baseUrl}/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`,
      {
        headers: {
          token: localStorage.getItem('userToken') as string,
        },
      },
    );
  }
  createComment(postId: string, content: string): Observable<any> {
    return this.myHttp.post(
      `${this.baseUrl}/posts/${postId}/comments`,
      { content }, // send the text here
      {
        headers: { token: localStorage.getItem('userToken') as string },
      },
    );
  }
  createCommentWithImage(postId: string, data: FormData): Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/posts/${postId}/comments`, data, {
      headers: { token: localStorage.getItem('userToken') as string },
    });
  }
  createReply(
    postId: string,
    commentId: string,
    content: string,
    image?: File,
  ): Observable<any> {
    const formData = new FormData();
    if (content) formData.append('content', content);
    if (image) formData.append('image', image);

    return this.myHttp.post(
      `${this.baseUrl}/posts/${postId}/comments/${commentId}/replies`,
      formData,
      {
        headers: { token: localStorage.getItem('userToken') as string },
      },
    );
  }

  sharePost(postId: string): Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/posts/${postId}/share`, null, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  createPost(postData: FormData): Observable<any> {
    return this.myHttp.post(`${this.baseUrl}/posts`, postData, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  deletePost(postId: string): Observable<any> {
    return this.myHttp.delete(`${this.baseUrl}/posts/${postId}`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  editPost(postId: string, data: FormData): Observable<any> {
    return this.myHttp.put(`${this.baseUrl}/posts/${postId}`, data, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  getSinglePost(postId: string): Observable<any> {
    return this.myHttp.get(`${this.baseUrl}/posts/${postId}`, {
      headers: {
        token: localStorage.getItem('userToken') as string,
      },
    });
  }

  deleteComment(postId: string, commentId: string): Observable<any> {
    return this.myHttp.delete(
      `${this.baseUrl}/posts/${postId}/comments/${commentId}`,
      {
        headers: {
          token: localStorage.getItem('userToken') as string,
        },
      },
    );
  }

  editComment(
    postId: string,
    commentId: string,
    content: string,
  ): Observable<any> {
    return this.myHttp.put(
      `${this.baseUrl}/posts/${postId}/comments/${commentId}`,
      { content },
      {
        headers: { token: localStorage.getItem('userToken') as string },
      },
    );
  }
}
