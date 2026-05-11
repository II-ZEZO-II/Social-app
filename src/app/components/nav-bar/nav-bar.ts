import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../services/user-service';
import { Login } from '../../services/login';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  auth = inject(Login);
  isDropdownOpen = false;
  isMenuOpen = false;
  userservice = inject(UserService);
  userName = JSON.parse(localStorage.getItem('userData') as string).name;
  userPhoto = JSON.parse(localStorage.getItem('userData') as string).photo;

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  closeDropdown() {
    this.isDropdownOpen = false;
  }

  loggingOut: boolean = false;
  logOut() {
    this.loggingOut = true;
    this.auth.logOut();
  }

  unreadCount: number = 0;
  getUnreadCount() {
    this.userservice.getUserNotificationsCount().subscribe({
      next: (res) => {
        this.unreadCount = res.data.unreadCount;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  isDarkMode: boolean = false;
  ngOnInit() {
    this.getUnreadCount();

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode = false;
      document.documentElement.classList.remove('dark');
    }
  }
}
