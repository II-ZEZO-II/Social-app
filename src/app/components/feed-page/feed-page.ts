import { Component, inject, HostListener, ElementRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SuggestedFriends } from '../suggested-friends/suggested-friends';
import { SideBar } from '../side-bar/side-bar';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../services/post-service';
import { PickerComponent } from '@ctrl/ngx-emoji-mart';
import { TranslatePipe } from '@ngx-translate/core';


@Component({
  selector: 'app-feed-page',
  imports: [
    RouterOutlet,
    SuggestedFriends,
    SideBar,
    FormsModule,
    PickerComponent,
    TranslatePipe
  ],
  templateUrl: './feed-page.html',
  styleUrl: './feed-page.css',
})
export class FeedPage {

  userData = JSON.parse(localStorage.getItem('userData')!);
  postService = inject(PostService);

  selectedPrivacy: string = 'public';
  postBody: string = '';
  loading: boolean = false;

  selectedFile!: File;

  createPost() {
    // allow text OR image OR both
    if (!this.postBody.trim() && !this.selectedFile) return;

    this.loading = true;

    const formData = new FormData();

    if (this.postBody.trim()) {
      formData.append('body', this.postBody);
    }

    formData.append('privacy', this.selectedPrivacy);

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.postService.createPost(formData).subscribe({
      next: (res) => {
        console.log(res);

        // reset
        this.postBody = '';
        this.selectedPrivacy = 'public';
        this.selectedFile = undefined as any;
        this.loading = false;
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      },
    });
  }

  imagePreview: any;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage() {
    this.selectedFile = undefined as any;
    this.imagePreview = null;
  }


showEmojiPicker = false;


toggleEmojiPicker(event: MouseEvent) {
  event.stopPropagation();
  this.showEmojiPicker = !this.showEmojiPicker;
}

addEmoji(event: any) {
  const emoji = event.emoji.native;
  this.postBody += emoji;
}
}
