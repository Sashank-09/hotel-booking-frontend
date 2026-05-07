import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: '../login/login.css'
})
export class Register {
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  phoneNumber = '';
  loading = false;
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private notif: NotificationService
  ) {}

  onSubmit(): void {
    if (!this.firstName || !this.lastName || !this.email || !this.password) {
      this.notif.warning('Please fill in all required fields');
      return;
    }

    this.loading = true;
    this.authService.register({
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
      phoneNumber: this.phoneNumber
    }).subscribe({
      next: () => {
        this.notif.success('Account created successfully!');
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.notif.error(err.error?.message || 'Registration failed');
      }
    });
  }
}
