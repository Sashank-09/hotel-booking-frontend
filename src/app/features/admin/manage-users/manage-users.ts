import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { NotificationService } from '../../../core/services/notification.service';
import { AdminUserDto } from '../../../core/models/admin.models';

@Component({
  selector: 'app-manage-users',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="section-header animate-fade-in-up">
          <h1>Manage Users</h1>
          <p>View and manage all registered users</p>
        </div>
        <a routerLink="/admin" class="btn btn-secondary btn-sm" style="margin-bottom: 24px;">← Back to Dashboard</a>

        @if (loading) {
          <div class="spinner-center"><div class="spinner"></div></div>
        } @else {
          <div class="glass-card-static animate-fade-in-up" style="overflow-x: auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Points</th>
                  <th>Bookings</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (user of users; track user.userId) {
                  <tr>
                    <td style="font-weight: 500; color: var(--text-primary);">{{ user.firstName }} {{ user.lastName }}</td>
                    <td>{{ user.email }}</td>
                    <td>{{ user.phoneNumber || '—' }}</td>
                    <td><span class="badge" [class]="user.role === 'Admin' ? 'badge-gold' : 'badge-active'">{{ user.role }}</span></td>
                    <td>{{ user.loyaltyPoints }}</td>
                    <td>{{ user.totalBookings }}</td>
                    <td>{{ user.createdAt | date:'shortDate' }}</td>
                    <td>
                      @if (user.role !== 'Admin') {
                        <button class="btn btn-danger btn-sm" (click)="deleteUser(user.userId)">Delete</button>
                      }
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>
  `
})
export class ManageUsers implements OnInit {
  users: AdminUserDto[] = [];
  loading = true;

  constructor(private adminService: AdminService, private notif: NotificationService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.adminService.getAllUsers().subscribe({
      next: (data) => { this.users = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  deleteUser(userId: string): void {
    if (!confirm('Are you sure you want to delete this user?')) return;
    this.adminService.deleteUser(userId).subscribe({
      next: () => { this.notif.success('User deleted'); this.loadUsers(); },
      error: (err) => this.notif.error(err.error?.message || 'Delete failed')
    });
  }
}
