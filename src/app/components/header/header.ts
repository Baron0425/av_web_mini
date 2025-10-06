import { Component, OnInit } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Constants } from '../../config/constants';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbar, CommonModule, MatButtonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header implements OnInit {
  showCategory = false;
  showProfileMenu = false;

  user: any = null;
  profileImage: string = 'assets/default-avatar.png';

  constructor(private router: Router, private constants: Constants) {}

  ngOnInit() {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
      this.profileImage = this.user.photo
        ? `${this.constants.API_ENDPOINT}${this.user.photo}`
        : 'assets/default-avatar.png';
    }
  }

  toggleCategory() {
    this.showCategory = !this.showCategory;
    this.showProfileMenu = false;
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
    this.showCategory = false;
  }

  goToEditProfile() {
    this.router.navigate(['/edit-profile']);
  }

  // ✅ เพิ่ม logout function
  logout() {
    localStorage.removeItem('user'); // ลบข้อมูลผู้ใช้
    this.router.navigate(['/']); // กลับไปหน้า login
  }
}
