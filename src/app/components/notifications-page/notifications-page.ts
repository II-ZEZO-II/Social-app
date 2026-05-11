import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user-service';
import { NgClass } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
export interface Notification {
  _id: string;
  recipient: User;
  actor: User;
  type: string;
  entityType: string;
  entityId: string;
  isRead: boolean;
  createdAt: string;
  entity: PostEntity;
}
export interface User {
  _id: string;
  name: string;
  photo: string;
}
export interface PostEntity {
  _id: string;
  body: string;
  image: string;
  user: string;
  commentsCount: number;
  topComment: Comment;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
}

@Component({
  selector: 'app-notifications-page',
  imports: [NgClass,TranslatePipe],
  templateUrl: './notifications-page.html',
  styleUrl: './notifications-page.css',
})
export class NotificationsPage {
  userservice = inject(UserService);

  filter: 'all' | 'unread' = 'all';
  notifications: Notification[] = [];

  ngOnInit() {
    this.loadNotifications();
    this.getUnreadCount()
  }

  loader:boolean = false;
  loadNotifications() {
    this.getUnreadCount()
    this.loader = true
    this.userservice.getNotifications(this.filter).subscribe({
      next: (res) => {
        this.notifications = res.data.notifications;
        this.loader = false
      },
    });
  }

  changeFilter(newFilter: 'all' | 'unread') {
    this.filter = newFilter;
    this.loadNotifications();
  }

  formatTime(date: string): string {
    const now = new Date().getTime();
    const past = new Date(date).getTime();
    const diff = (now - past) / 1000;

    if (diff < 60) return 'now';
    if (diff < 3600) return Math.floor(diff / 60) + 'm';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h';
    return Math.floor(diff / 86400) + 'd';
  }

  unreadCount:number = 0
  getUnreadCount(){
    this.userservice.getUserNotificationsCount().subscribe({
      next:(res)=>{
        this.unreadCount = res.data.unreadCount;
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  marking:string|null = null
  marknotification(item:any){
    this.marking=item._id
    this.userservice.markAsRead(item._id).subscribe({
      next:(res)=>{
        item.isRead = true;
        this.marking=null;
        this.getUnreadCount()
      },
      error:(err)=>{
        console.log(err)
        this.marking=null;
      }
    })
  }
  markAll:boolean = false;
  markAllNotifications(){
    this.markAll = true;
    this.userservice.markAllAsRead().subscribe({
      next:(res)=>{
        this.markAll = false;
        this.notifications.forEach((item) => (item.isRead = true));
        this.getUnreadCount()
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
