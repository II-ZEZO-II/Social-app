import { Router } from '@angular/router';
import { GetSuggestions } from './../../services/get-suggestions';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';


export interface SuggestedFriend {
  _id: string;
  name: string;
  username?: string;
  photo: string;
  mutualFollowersCount: number;
  followersCount: number;
}


@Component({
  selector: 'app-suggested-friends',
  imports: [FormsModule,TranslatePipe],
  templateUrl: './suggested-friends.html',
  styleUrl: './suggested-friends.css',
})
export class SuggestedFriends {
  SuggestedFriend: SuggestedFriend[] = [];
  getFriends = inject(GetSuggestions);
  router = inject(Router);
  loadingFriends: Boolean = false;
  isDarkMode: boolean = false;

  ngOnInit(): void {
    this.loadingFriends = true;
    this.getSuggestedFriends();

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
    }
  }

  getSuggestedFriends() {
    this.getFriends.getFriendsSuggestion().subscribe({
      next: (res) => {
        this.SuggestedFriend = res.data.suggestions;
        this.gettingMore = false;
        this.loadingFriends = false;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  following: string | null = null;
  followFriends(id: string) {
    this.following = id;
    this.getFriends.follow(id).subscribe({
      next: (res) => {
        this.following = null;
        this.getSuggestedFriends();
      },
    });
  }

  gettingMore: boolean = false;
  getMoreFriends(numb: number) {
    this.gettingMore = true;
    this.getFriends.viewMore(numb);
    this.getSuggestedFriends();
  }

  viewUser(userId: string) {
    this.router.navigate(['/home/user', userId]);
  }
}
