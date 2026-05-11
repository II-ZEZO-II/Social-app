import { Router } from '@angular/router';
import { Component, ElementRef, inject, QueryList, ViewChildren } from '@angular/core';
import { PostService } from '../../services/post-service';
import { FormsModule } from '@angular/forms';
import { PickerModule } from '@ctrl/ngx-emoji-mart';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

export interface User {
  _id: string;
  name: string;
  username?: string;
  photo: string;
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

  liking?: boolean;
}

@Component({
  selector: 'app-feed-content',
  imports: [FormsModule, PickerModule, CommonModule, TranslateModule],
  templateUrl: './feed-content.html',
  styleUrl: './feed-content.css',
})
export class FeedContent {
  router = inject(Router);
  userId = JSON.parse(localStorage.getItem('userData') as string)._id;
  userData = JSON.parse(localStorage.getItem('userData')!);

  postservice = inject(PostService);
  loadingPosts: boolean = false;

  @ViewChildren('editArea') editArea!: QueryList<ElementRef>;

  dropDown: string | null = null;
  toggleDropdown(postId: string) {
    if (this.dropDown === postId) {
      this.dropDown = null;
    } else {
      this.dropDown = postId;
    }
  }

  posts: Post[] = [];
  getPosts() {
    this.postservice.getFeeds().subscribe({
      next: (res) => {
        this.posts = res.data.posts;
        this.loadingPosts = false;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  isDarkMode: boolean = false;
  ngOnInit(): void {
    this.loadingPosts = true;
    this.getPosts();

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
    }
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

  likePost(post: Post) {
    post.liking = true;

    this.postservice.likeUnlickPosts(post._id).subscribe({
      next: (res) => {
        post.liking = false;

        if (post.likes.includes(this.userId)) {
          post.likes = post.likes.filter((id) => id !== this.userId);
          post.likesCount--;
        } else {
          post.likes.push(this.userId);
          post.likesCount++;
        }
      },
      error: (err) => {
        post.liking = false;
        console.log(err);
      },
    });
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

  openComments: string | null = null;
  loadingComments: string | null = null;
  moreComments: string | null = null;
  likingComment: string | null = null;
  commentsData: Comment[] = [];
  hasMoreComments: boolean | null = null;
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
  Comments(postId: string, isLoadMore: boolean = false) {
    if (!isLoadMore) {
      this.loadingComments = postId;
    }

    this.postservice.getComments(postId).subscribe({
      next: (res) => {
        this.loadingComments = null;
        this.moreComments = null;

        this.commentsData = res.data.comments;

        this.hasMoreComments =
          res.data.comments.length === this.postservice.commentsCount;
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
    this.Comments(postId, true);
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
  repliesData: Comment[] = [];
  openReplies: string | null = null;
  loadingReplies: string | null = null;
  toggleReplies(post: Post, comment: Comment) {
    if (this.openReplies === comment._id) {
      this.openReplies = null;
      this.repliesData = [];
    } else {
      this.openReplies = comment._id;
      this.repliesData = [];
      this.loadingReplies = comment._id;

      this.postservice.getCommentReplies(post._id, comment._id).subscribe({
        next: (res) => {
          this.repliesData = res.data.replies; // store in comment
          this.loadingReplies = null;
        },
        error: (err) => {
          console.log(err);
          this.loadingReplies = null;
        },
      });
    }
  }
  likingReply: string | null = null;
  likeReply(post: Post, reply: Comment) {
    this.likingReply = reply._id;

    this.postservice.likeUnlickComment(post._id, reply._id).subscribe({
      next: () => {
        this.likingReply = null;

        if (reply.likes.includes(this.userId)) {
          reply.likes = reply.likes.filter((id) => id !== this.userId);
        } else {
          reply.likes.push(this.userId);
        }
      },
      error: (err) => {
        console.log(err);
        this.likingReply = null;
      },
    });
  }

  newComment: string = '';
  postingComment: boolean = false;

  postComment(post: Post) {
    if (!this.newComment.trim() && !this.selectedImage) return;
    this.postingComment = true;
    const formData = new FormData();
    if (this.newComment.trim()) formData.append('content', this.newComment);
    if (this.selectedImage) formData.append('image', this.selectedImage);
    this.postservice.createCommentWithImage(post._id, formData).subscribe({
      next: (res) => {
        this.commentsData.unshift(res.data.comment);

        post.commentsCount++;

        this.newComment = '';
        this.selectedImage = null;
        this.postingComment = false;

        this.openComments = post._id;
      },
      error: (err) => {
        console.log(err);
        this.postingComment = false;
      },
    });
  }
  selectedImage: File | null = null;

  onFileSelected(event: any) {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedImage = event.target.files[0];
    }
  }

  replyTexts: { [key: string]: string } = {};
  replyPosting: { [key: string]: boolean } = {};
  postReply(post: Post, comment: Comment) {
    const text = this.replyTexts[comment._id]?.trim();
    if (!text) return;

    this.replyPosting[comment._id] = true;

    this.postservice.createReply(post._id, comment._id, text).subscribe({
      next: (res) => {
        if (!this.repliesData) this.repliesData = [];
        this.repliesData.unshift(res.data.reply);
        this.replyTexts[comment._id] = '';
        this.replyPosting[comment._id] = false;
        this.openReplies = comment._id;
        comment.repliesCount++;
      },
      error: (err) => {
        console.log(err);
        this.replyPosting[comment._id] = false;
      },
    });
  }

  sharing: string | null = null;
  sharePost(post: Post) {
    this.sharing = post._id;
    this.postservice.sharePost(post._id).subscribe({
      next: (res) => {
        console.log(res);
        this.sharing = null;
      },
      error: (err) => {
        console.log(err);
        this.sharing = null;
      },
    });
  }

  deleting: string | null = null;
  deletePost(post: Post) {
    this.deleting = post._id;
    console.log(post._id);
    this.postservice.deletePost(post._id).subscribe({
      next: (res) => {
        console.log(res);
        this.posts = this.posts.filter((p) => p._id !== post._id);
        this.deleting = null;
      },
      error: (err) => {
        console.log(err);
        this.deleting = null;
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

  editingPostId: string | null = null;
  editedPostBody: string = '';
  editedPostPrivacy: string = '';
  updatingPost: string | null = null;
  editPost(post: any) {
    console.log('test');
    this.editingPostId = post._id;
    this.editedPostBody = post.body || '';
    this.editedPostPrivacy = post.privacy;
    this.dropDown = null;

    setTimeout(() => {
      this.editArea.first?.nativeElement.focus();
    }, 0);
  }
  cancelEdit() {
    this.editingPostId = null;
    this.editedPostBody = '';
  }
  updatePost(post: any) {
    if (!this.editedPostBody.trim() && !post.image) return;

    this.updatingPost = post._id;

    const formData = new FormData();
    formData.append('body', this.editedPostBody.trim() || ' ');
    formData.append('privacy', this.editedPostPrivacy);
    this.postservice.editPost(post._id, formData).subscribe({
      next: (res: any) => {
        post.body = this.editedPostBody;
        post.privacy = this.editedPostPrivacy;
        if (res?.post?.image) {
          post.image = res.post.image;
        }
        this.editingPostId = null;
        this.updatingPost = null;
        this.editedPostBody = '';
        this.selectedImage = null;
        this.editedPostPrivacy = '';
      },

      error: (err) => {
        console.error(err);
        this.updatingPost = null;
      },
    });
  }

  showEmojiPicker = false;
  toggleEmojiPicker(event: MouseEvent) {
    event.stopPropagation();
    this.showEmojiPicker = !this.showEmojiPicker;
  }
  addEmoji(event: any) {
    const emoji = event.emoji.native;
    this.newComment += emoji;
  }

  editingCommentId: string | null = null;
  editedCommentContent: string = '';
  deletingCommentId: string | null = null;
  updatingCommentId: string | null = null;
  commentDropdown: string | null = null;

  toggleCommentDropdown(commentId: string) {
    if (this.commentDropdown === commentId) {
      this.commentDropdown = null;
    } else {
      this.commentDropdown = commentId;
    }
  }

  editComment(comment: Comment) {
    this.editingCommentId = comment._id;
    this.editedCommentContent = comment.content;
  }

  cancelEditComment() {
    this.editingCommentId = null;
    this.editedCommentContent = '';
  }

  updateComment(post: Post, comment: Comment) {
    if (!this.editedCommentContent.trim()) return;

    this.updatingCommentId = comment._id;

    this.postservice
      .editComment(post._id, comment._id, this.editedCommentContent.trim())
      .subscribe({
        next: (res) => {
          comment.content = this.editedCommentContent;
          this.editingCommentId = null;
          this.editedCommentContent = '';
          this.updatingCommentId = null;
        },
        error: (err) => {
          console.log(err);
          this.updatingCommentId = null;
        },
      });
  }

  deleteComment(post: Post, comment: Comment) {
    this.deletingCommentId = comment._id;

    this.postservice.deleteComment(post._id, comment._id).subscribe({
      next: () => {

        this.commentsData = this.commentsData.filter(
          (c) => c._id !== comment._id,
        );
        post.commentsCount--;
        this.deletingCommentId = null;
      },
      error: (err) => {
        console.log(err);
        this.deletingCommentId = null;
      },
    });
  }

  editingReplyId: string | null = null;
  editedReplyContent: string = '';
  deletingReplyId: string | null = null;
  updatingReplyId: string | null = null;
  replyDropdown: string | null = null;

  toggleReplyDropdown(replyId: string) {
    if (this.replyDropdown === replyId) {
      this.replyDropdown = null;
    } else {
      this.replyDropdown = replyId;
    }
  }

  editReply(reply: Comment) {
    this.editingReplyId = reply._id;
    this.editedReplyContent = reply.content;
  }

  cancelEditReply() {
    this.editingReplyId = null;
    this.editedReplyContent = '';
  }

  updateReply(post: Post, reply: Comment) {
    if (!this.editedReplyContent.trim()) return;

    this.updatingReplyId = reply._id;

    this.postservice
      .editComment(post._id, reply._id, this.editedReplyContent.trim())
      .subscribe({
        next: (res) => {
          reply.content = this.editedReplyContent;
          this.editingReplyId = null;
          this.editedReplyContent = '';
          this.updatingReplyId = null;
        },
        error: (err) => {
          console.log(err);
          this.updatingReplyId = null;
        },
      });
  }

  deleteReply(post: Post, reply: Comment, comment: Comment) {
    this.deletingReplyId = reply._id;

    this.postservice.deleteComment(post._id, reply._id).subscribe({
      next: () => {
        this.repliesData = this.repliesData.filter((r) => r._id !== reply._id);
        comment.repliesCount--;
        this.deletingReplyId = null;
      },
      error: (err) => {
        console.log(err);
        this.deletingReplyId = null;
      },
    });
  }
}
