import { verificationGuardGuard } from './guards/verification-guard-guard';
import { Routes } from '@angular/router';
import { authenticationGuard } from './guards/authentication-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  {
    path: 'register',
    loadComponent: () =>
      import('./components/register-page/register-page').then(
        (c) => c.RegisterPage,
      ),
    canActivate: [verificationGuardGuard],
    title: 'register',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        loadComponent: () =>
          import('./components/log-in/log-in').then((c) => c.LogIn),
        title: 'login',
      },
      {
        path: 'signup',
        loadComponent: () =>
          import('./components/sign-up/sign-up').then((c) => c.SignUp),
        title: 'signup',
      },
    ],
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./components/home-page/home-page').then((c) => c.HomePage),
    canActivate: [authenticationGuard],
    title: 'homePage',
    children: [
      { path: '', redirectTo: 'feed', pathMatch: 'full' },
      {
        path: 'feed',
        loadComponent: () =>
          import('./components/feed-page/feed-page').then((c) => c.FeedPage),
        title: 'feeds',
        children: [
          { path: '', redirectTo: 'feed', pathMatch: 'full' },
          {
            path: 'feed',
            loadComponent: () =>
              import('./components/feed-content/feed-content').then(
                (c) => c.FeedContent,
              ),
          },
          {
            path: 'myposts',
            loadComponent: () =>
              import('./components/my-posts/my-posts').then((c) => c.MyPosts),
          },
          {
            path: 'community',
            loadComponent: () =>
              import('./components/community/community').then(
                (c) => c.Community,
              ),
          },
          {
            path: 'saved',
            loadComponent: () =>
              import('./components/saved-posts/saved-posts').then(
                (c) => c.SavedPosts,
              ),
          },
        ],
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./components/profile-page/profile-page').then(
            (c) => c.ProfilePage,
          ),
        title: 'profile',
        children: [
          { path: '', redirectTo: 'myPosts', pathMatch: 'full' },
          {
            path: 'saved',
            loadComponent: () =>
              import('./components/saved-posts/saved-posts').then(
                (c) => c.SavedPosts,
              ),
            title: 'savedPosts',
          },
          {
            path: 'myPosts',
            loadComponent: () =>
              import('./components/my-posts/my-posts').then((c) => c.MyPosts),
            title: 'myPosts',
          },
          { path: '**', redirectTo: 'profile', pathMatch: 'full' },
        ],
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./components/notifications-page/notifications-page').then(
            (c) => c.NotificationsPage,
          ),
        title: 'notifications',
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./components/settings-page/settings-page').then(
            (c) => c.SettingsPage,
          ),
        title: 'settings',
      },
      {
        path: 'single-post/:id',
        loadComponent: () =>
          import('./components/single-post/single-post').then(
            (c) => c.SinglePost,
          ),
        title: 'post',
      },
      {
        path: 'user/:id',
        loadComponent: () =>
          import('./components/user-page/user-page').then(
            (c) => c.UserPage,
          ),
        title: 'user',
      }
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/not-found/not-found').then((c) => c.NotFound),
    title: 'not found',
  },
];
