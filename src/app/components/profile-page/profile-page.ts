import { RouterOutlet, RouterLinkWithHref, RouterLinkActive, Router } from '@angular/router';
import { UserService } from './../../services/user-service';
import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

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

@Component({
  selector: 'app-profile-page',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive, TranslatePipe],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css',
})
export class ProfilePage {
  myProfile = inject(UserService);
  profileDetails!: User;
  userId = JSON.parse(localStorage.getItem('userData') as string)._id;
  userPostCount: number = 0;

  getMyPosts(userId: string) {
    this.myProfile.getUserPosts(userId).subscribe({
      next: (res) => {
        this.userPostCount = res.data.posts.length;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  loadingProfile: boolean = false;
  getProfile() {
    this.myProfile.getUserDetails().subscribe({
      next: (res) => {
        this.profileDetails = res.data.user;
        this.loadingProfile = false;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  ngOnInit() {
    this.loadingProfile = true;
    this.getProfile();
    this.getMyPosts(this.userId);
  }

  showCoverLayer: boolean = false;
  selectedCover: string = '';
  updatingCover:boolean = false;
  openCover(img: string) {
    this.showCoverLayer = true;
    this.selectedCover = img;
  }
  closeCover() {
    this.showCoverLayer = false;
  }
  onCoverSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    
    this.updatingCover = true;
    this.myProfile.uploadUserCover(file).subscribe({
      next: (res) => {
        console.log(res);
        this.profileDetails.cover = res.data.cover;
        this.updatingCover = false;
      },
      error: (err) => {
        console.log(err)
        this.updatingCover = false;
      },
    });
  }
  removeUserCover() {
    this.updatingCover = true;
    this.myProfile.deleteUserCover().subscribe({
      next: (res) => {
        console.log(res);
        this.profileDetails.cover = '';
        this.updatingCover = false;
      },
      error: (err) => {
        console.log;
        this.updatingCover = false;
      },
    });
  }

  showPhotoLayer: boolean = false;
  selectedPhoto: string = '';
  updatingPhoto:boolean = false;
  openPhoto(img: string) {
    this.showCoverLayer = true;
    this.selectedCover = img;
  }
  closePhoto() {
    this.showCoverLayer = false;
  }
  onPhotoSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    
    this.updatingPhoto = true;
    this.myProfile.uploadUserPhoto(file).subscribe({
      next: (res) => {
        console.log(res);
        this.profileDetails.photo = res.data.photo;
        this.updatingPhoto = false;
      },
      error: (err) => {
        console.log(err)
        this.updatingPhoto = false;
      },
    });
  }
}
