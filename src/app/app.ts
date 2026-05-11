import { Community } from './components/community/community';
import { SettingsPage } from './components/settings-page/settings-page';
import { ProfilePage } from './components/profile-page/profile-page';
import { NotificationsPage } from './components/notifications-page/notifications-page';
import { HomePage } from './components/home-page/home-page';
import { RegisterPage } from './components/register-page/register-page';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LogIn } from './components/log-in/log-in';
import { SignUp } from './components/sign-up/sign-up';
import { NotFound } from './components/not-found/not-found';
import { FeedPage } from './components/feed-page/feed-page';
import { NavBar } from './components/nav-bar/nav-bar';
import { SavedPosts } from './components/saved-posts/saved-posts';
import { MyPosts } from './components/my-posts/my-posts';
import { SuggestedFriends } from './components/suggested-friends/suggested-friends';
import { SinglePost } from './components/single-post/single-post';
import { UserPage } from './components/user-page/user-page';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RegisterPage,
    LogIn,
    SignUp,
    NotFound,
    HomePage,
    FeedPage,
    NavBar,
    NotificationsPage,
    ProfilePage,
    SettingsPage,
    Community,
    SavedPosts,
    MyPosts,
    SuggestedFriends,
    SinglePost,
    UserPage,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected title = 'socialApp';

  constructor(private translate: TranslateService) {}

  ngOnInit() {
    // Load saved language from localStorage
    const savedLang = localStorage.getItem('lang');
    const lang = savedLang === 'ar' ? 'ar' : 'en';

    this.translate.use(lang);

    if (lang === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'en';
    }
  }
}
