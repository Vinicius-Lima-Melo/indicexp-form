// src/app/components/admin/login/admin-login.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.scss'],
})
export class AdminLoginComponent {
  auth = inject(AuthService);

  email    = '';
  password = '';
  showPass = false;

  async login(): Promise<void> {
    if (!this.email || !this.password) return;
    await this.auth.login(this.email, this.password);
  }
}