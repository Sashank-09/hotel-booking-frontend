import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HotelService } from '../../../core/services/hotel.service';
import { AdminService } from '../../../core/services/admin.service';
import { NotificationService } from '../../../core/services/notification.service';
import { HotelDto, CreateHotelDto, UpdateHotelDto } from '../../../core/models/hotel.models';

@Component({
  selector: 'app-manage-hotels',
  imports: [FormsModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="section-header animate-fade-in-up">
          <h1>Manage Hotels</h1>
          <p>Create, edit, and manage hotel properties</p>
        </div>
        <div style="display: flex; gap: 12px; margin-bottom: 24px;">
          <a routerLink="/admin" class="btn btn-secondary btn-sm">← Dashboard</a>
          <button class="btn btn-primary btn-sm" (click)="openCreate()">+ Add Hotel</button>
        </div>

        @if (loading) {
          <div class="spinner-center"><div class="spinner"></div></div>
        } @else {
          <div class="glass-card-static animate-fade-in-up" style="overflow-x: auto;">
            <table class="data-table">
              <thead><tr><th>Name</th><th>City</th><th>Country</th><th>Rating</th><th>Rooms</th><th>Price From</th><th>Actions</th></tr></thead>
              <tbody>
                @for (hotel of hotels; track hotel.id) {
                  <tr>
                    <td style="font-weight: 500; color: var(--text-primary);">{{ hotel.name }}</td>
                    <td>{{ hotel.city }}</td>
                    <td>{{ hotel.country }}</td>
                    <td><span class="stars">{{ '★'.repeat(Math.round(hotel.starRating)) }}</span></td>
                    <td>{{ hotel.totalRooms }}</td>
                    <td style="color: var(--gold);">\${{ hotel.startingPrice }}</td>
                    <td>
                      <div style="display: flex; gap: 6px;">
                        <button class="btn btn-secondary btn-sm" (click)="openEdit(hotel)">Edit</button>
                        <button class="btn btn-danger btn-sm" (click)="deleteHotel(hotel.id)">Delete</button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }

        @if (showModal) {
          <div class="modal-overlay" (click)="showModal = false">
            <div class="modal-content" (click)="$event.stopPropagation()">
              <div class="modal-header">
                <h3>{{ editingId ? 'Edit' : 'Create' }} Hotel</h3>
                <button class="modal-close" (click)="showModal = false">✕</button>
              </div>
              <div class="form-group"><label>Name</label><input class="form-control" [(ngModel)]="form.name" /></div>
              <div class="form-group"><label>Description</label><textarea class="form-control" [(ngModel)]="form.description" rows="3"></textarea></div>
              <div class="form-row">
                <div class="form-group"><label>Location</label><input class="form-control" [(ngModel)]="form.location" /></div>
                <div class="form-group"><label>City</label><input class="form-control" [(ngModel)]="form.city" /></div>
              </div>
              <div class="form-row">
                <div class="form-group"><label>Country</label><input class="form-control" [(ngModel)]="form.country" /></div>
                <div class="form-group"><label>Star Rating</label><input type="number" class="form-control" min="1" max="5" [(ngModel)]="form.starRating" /></div>
              </div>
              <div class="form-group"><label>Image URL</label><input class="form-control" [(ngModel)]="form.imageUrl" /></div>
              @if (editingId) {
                <div class="form-group">
                  <label>
                    <input type="checkbox" [(ngModel)]="form.isActive" /> Active
                  </label>
                </div>
              }
              <div class="modal-actions">
                <button class="btn btn-secondary" (click)="showModal = false">Cancel</button>
                <button class="btn btn-primary" (click)="save()" [disabled]="saving">
                  @if (saving) { <span class="spinner spinner-sm"></span> } @else { {{ editingId ? 'Update' : 'Create' }} }
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class ManageHotels implements OnInit {
  hotels: HotelDto[] = [];
  loading = true;
  showModal = false;
  saving = false;
  editingId: number | null = null;
  Math = Math;

  form: any = { name: '', description: '', location: '', city: '', country: '', imageUrl: '', starRating: 4, isActive: true };

  constructor(private hotelService: HotelService, private adminService: AdminService, private notif: NotificationService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.hotelService.getAll().subscribe({
      next: (data) => { this.hotels = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form = { name: '', description: '', location: '', city: '', country: '', imageUrl: '', starRating: 4, isActive: true };
    this.showModal = true;
  }

  openEdit(hotel: HotelDto): void {
    this.editingId = hotel.id;
    this.form = { ...hotel, isActive: true };
    this.showModal = true;
  }

  save(): void {
    this.saving = true;
    if (this.editingId) {
      this.adminService.updateHotel(this.editingId, this.form as UpdateHotelDto).subscribe({
        next: () => { this.saving = false; this.showModal = false; this.notif.success('Hotel updated'); this.load(); },
        error: (err) => { this.saving = false; this.notif.error(err.error?.message || 'Update failed'); }
      });
    } else {
      this.hotelService.create(this.form as CreateHotelDto).subscribe({
        next: () => { this.saving = false; this.showModal = false; this.notif.success('Hotel created'); this.load(); },
        error: (err) => { this.saving = false; this.notif.error(err.error?.message || 'Create failed'); }
      });
    }
  }

  deleteHotel(id: number): void {
    if (!confirm('Delete this hotel?')) return;
    this.adminService.deleteHotel(id).subscribe({
      next: () => { this.notif.success('Hotel deleted'); this.load(); },
      error: (err) => this.notif.error(err.error?.message || 'Delete failed')
    });
  }
}
