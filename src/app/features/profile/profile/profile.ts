import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../core/services/user.service';
import { NotificationService } from '../../../core/services/notification.service';
import { UserProfileDto } from '../../../core/models/auth.models';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  template: `
    <div class="page-wrapper">
      <div class="container" style="max-width: 600px;">
        <div class="section-header animate-fade-in-up">
          <h1>My Profile</h1>
          <p>Manage your personal information</p>
        </div>

        @if (loading) {
          <div class="spinner-center"><div class="spinner"></div></div>
        } @else if (profile) {
          <div class="glass-card-static animate-fade-in-up" style="animation-delay: 0.1s;">
            <div class="profile-avatar">
              <div class="avatar-lg">{{ profile.firstName?.charAt(0) }}{{ profile.lastName?.charAt(0) }}</div>
              <div>
                <h2>{{ profile.firstName }} {{ profile.lastName }}</h2>
                <p class="profile-email">{{ profile.email }}</p>
              </div>
            </div>

            <div class="loyalty-badge">
              <span>⭐</span>
              <span>{{ profile.loyaltyPoints }} Loyalty Points</span>
            </div>

            <div class="divider"></div>

            @if (editing) {
              <form (ngSubmit)="saveProfile()">
                <div class="form-row">
                  <div class="form-group">
                    <label>First Name</label>
                    <input class="form-control" [(ngModel)]="editData.firstName" name="firstName" required />
                  </div>
                  <div class="form-group">
                    <label>Last Name</label>
                    <input class="form-control" [(ngModel)]="editData.lastName" name="lastName" required />
                  </div>
                </div>
                <div class="form-group">
                  <label>Phone Number</label>
                  <input class="form-control" [(ngModel)]="editData.phoneNumber" name="phoneNumber" />
                </div>
                <div class="form-actions">
                  <button type="button" class="btn btn-secondary" (click)="editing = false">Cancel</button>
                  <button type="submit" class="btn btn-primary" [disabled]="saving">
                    @if (saving) { <span class="spinner spinner-sm"></span> Saving... } @else { Save Changes }
                  </button>
                </div>
              </form>
            } @else {
              <div class="profile-details">
                <div class="detail-item"><span class="label">Email</span><span class="value">{{ profile.email }}</span></div>
                <div class="detail-item"><span class="label">Phone</span><span class="value">{{ profile.phoneNumber || 'Not set' }}</span></div>
              </div>
              <button class="btn btn-secondary" style="margin-top: 24px;" (click)="startEdit()">Edit Profile</button>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .profile-avatar { display: flex; align-items: center; gap: 20px; margin-bottom: 20px; }
    .avatar-lg { width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, #D4AF37, #B8960F); display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: 700; color: #1a1a2e; flex-shrink: 0; }
    .profile-avatar h2 { font-size: 1.3rem; font-weight: 600; }
    .profile-email { color: var(--text-muted); font-size: 0.88rem; }
    .loyalty-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(212, 175, 55, 0.12); border: 1px solid rgba(212, 175, 55, 0.2); padding: 8px 16px; border-radius: 20px; color: var(--gold); font-size: 0.88rem; font-weight: 500; }
    .profile-details { display: flex; flex-direction: column; gap: 16px; }
    .detail-item { display: flex; flex-direction: column; gap: 4px; }
    .label { font-size: 0.78rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
    .value { font-size: 0.95rem; color: var(--text-primary); }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px; }
  `]
})
export class Profile implements OnInit {
  profile: UserProfileDto | null = null;
  loading = true;
  editing = false;
  saving = false;
  editData = { firstName: '', lastName: '', phoneNumber: '' };

  constructor(private userService: UserService, private notif: NotificationService) {}

  ngOnInit(): void {
    this.userService.getProfile().subscribe({
      next: (p) => { this.profile = p; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  startEdit(): void {
    if (this.profile) {
      this.editData = {
        firstName: this.profile.firstName,
        lastName: this.profile.lastName,
        phoneNumber: this.profile.phoneNumber
      };
      this.editing = true;
    }
  }

  saveProfile(): void {
    this.saving = true;
    this.userService.updateProfile(this.editData).subscribe({
      next: () => {
        this.saving = false;
        this.editing = false;
        this.notif.success('Profile updated!');
        if (this.profile) {
          this.profile.firstName = this.editData.firstName;
          this.profile.lastName = this.editData.lastName;
          this.profile.phoneNumber = this.editData.phoneNumber;
        }
      },
      error: (err) => {
        this.saving = false;
        this.notif.error(err.error?.message || 'Update failed');
      }
    });
  }
}
