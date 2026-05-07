import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  email = '';
  password = '';
  loading = false;
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private notif: NotificationService
  ) {}

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.notif.warning('Please fill in all fields');
      return;
    }

    this.loading = true;
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.notif.success('Welcome back!');
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.notif.error(err.error?.message || 'Invalid credentials');
      }
    });
  }
}
