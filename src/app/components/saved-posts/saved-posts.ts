import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user-service';
import { PostService } from '../../services/post-service';
import { Router } from '@angular/router';
import { TranslateModule, } from '@ngx-translate/core';
export interface User {
  _id: string;
  id: string;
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
}
export interface Comment {
  _id: string;
  content: string;
  image?: string;
  commentCreator: User;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
  repliesCount: number;
}
export interface Post {
  _id: string;
  id: string;
  body?: string;
  image?: string;
  privacy: 'public' | 'following' | 'private';
  user: User;

  sharedPost: Post | null;

  likes: string[];
  likesCount: number;

  commentsCount: number;
  topComment: Comment | null;

  sharesCount: number;
  isShare: boolean;
  bookmarked: boolean;

  createdAt: string;

  isLiked?: boolean;
  puttingLike: boolean;
}

@Component({
  selector: 'app-saved-posts',
  imports: [TranslateModule],
  templateUrl: './saved-posts.html',
  styleUrl: './saved-posts.css',
})
export class SavedPosts {
  userservice = inject(UserService);
  postservice = inject(PostService);
  router = inject(Router);
  userId = JSON.parse(localStorage.getItem('userData') as string)._id;
  isLoading: boolean = false;
  ngOnInit(): void {
    this.getBookmarks();
    this.isLoading = true;
  }
  userbookmarks: Post[] = [];
  getBookmarks() {
    this.userservice.getUserBookmarks().subscribe({
      next: (res) => {
        this.userbookmarks = res.data.bookmarks;
        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  dropDown: string | null = null;
  toggleDropdown(postId: string) {
    if (this.dropDown === postId) {
      this.dropDown = null;
    } else {
      this.dropDown = postId;
    }
  }
  openBookmark: string | null = null;
  bookmarking: boolean = false;
  savePost(post: Post) {
    this.bookmarking = true;
    this.postservice.saveUnsavePosts(post._id).subscribe({
      next: () => {
        this.bookmarking = false;
        post.bookmarked = !post.bookmarked;

        const user = JSON.parse(localStorage.getItem('userData')!);

        if (post.bookmarked) {
          user.bookmarks.push(post._id);
        } else {
          user.bookmarks = user.bookmarks.filter(
            (id: string) => id !== post._id,
          );
        }

        localStorage.setItem('userData', JSON.stringify(user));
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  timeAgo(postDate: string): string {
    const now = new Date();
    const date = new Date(postDate);
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 60) return `${diff} s`;
    if (diff < 3600) return `${Math.floor(diff / 60)} m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} h`;
    return `${Math.floor(diff / 86400)} day`;
  }
  liking: boolean = false;
  likePost(post: Post) {
    this.liking = true;
    this.postservice.likeUnlickPosts(post._id).subscribe({
      next: (res) => {
        this.liking = false;
        if (post.likes.includes(this.userId)) {
          post.likes = post.likes.filter((id) => id !== this.userId);
          post.likesCount--;
        } else {
          post.likes.push(this.userId);
          post.likesCount++;
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  openComments: string | null = null;
  loadingComments: string | null = null;
  moreComments: string | null = null;
  likingComment: string | null = null;
  commentsData: Comment[] = [];
  toggleComments(postId: string) {
    if (this.openComments === postId) {
      this.openComments = null;
      this.commentsData = [];
    } else {
      this.openComments = postId;
      this.commentsData = [];
      this.postservice.commentsCount = 5;
      this.Comments(postId);
    }
  }
  Comments(postId: string) {
    this.loadingComments = postId;
    this.postservice.getComments(postId).subscribe({
      next: (res) => {
        this.loadingComments = null;
        this.commentsData = res.data.comments;
        this.moreComments = null;
      },
      error: (err) => {
        console.log(err);
        this.loadingComments = null;
        this.moreComments = null;
      },
    });
  }
  getMoreComments(postId: string) {
    this.moreComments = postId;
    this.postservice.commentsCount += 5;
    this.Comments(postId);
  }
  formatDate(dateString: string): string {
    const date = new Date(dateString);

    const options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    };

    return date.toLocaleString('en-US', options);
  }
  likeComment(post: Post, comment: Comment) {
    this.likingComment = comment._id;

    this.postservice.likeUnlickComment(post._id, comment._id).subscribe({
      next: (res) => {
        this.likingComment = null;

        if (comment.likes.includes(this.userId)) {
          comment.likes = comment.likes.filter((id) => id !== this.userId);
        } else {
          comment.likes.push(this.userId);
        }
      },

      error: (err) => {
        console.log(err);
        this.likingComment = null;
      },
    });
  }

  viewDetails(postId: string) {
    this.router.navigate(['/home/single-post', postId]);
  }
  viewUser(userId: string) {
    if (userId === this.userId) {
      this.router.navigate(['/home/profile']);
    } else {
      this.router.navigate(['/home/user', userId]);
    }
  }
}
