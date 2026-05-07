import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-forgot-password',
  imports: [FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: '../login/login.css'
})
export class ForgotPassword {
  email = '';
  loading = false;
  sent = false;

  constructor(private authService: AuthService, private notif: NotificationService) {}

  onSubmit(): void {
    if (!this.email) {
      this.notif.warning('Please enter your email');
      return;
    }
    this.loading = true;
    this.authService.forgotPassword({ email: this.email }).subscribe({
      next: () => {
        this.loading = false;
        this.sent = true;
        this.notif.success('Reset link sent! Check your email.');
      },
      error: () => {
        this.loading = false;
        this.sent = true;
        this.notif.info('If the email exists, a reset link has been sent.');
      }
    });
  }
}
