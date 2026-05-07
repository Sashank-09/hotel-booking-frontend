import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { HotelService } from '../../../core/services/hotel.service';
import { RoomService } from '../../../core/services/room.service';
import { NotificationService } from '../../../core/services/notification.service';
import { RoomDto, CreateRoomDto, UpdateRoomDto } from '../../../core/models/room.models';
import { HotelDto } from '../../../core/models/hotel.models';

@Component({
  selector: 'app-manage-rooms',
  imports: [FormsModule, RouterLink, SlicePipe],
  template: `
    <div class="page-wrapper">
      <div class="container">
        <div class="section-header animate-fade-in-up">
          <h1>Manage Rooms</h1>
          <p>Create and manage rooms across all hotels</p>
        </div>
        <div style="display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; align-items: center;">
          <a routerLink="/admin" class="btn btn-secondary btn-sm">← Dashboard</a>
          <select class="form-control" style="max-width: 300px;" [(ngModel)]="selectedHotelId" (change)="loadRooms()">
            <option [ngValue]="0">— Select a Hotel —</option>
            @for (h of hotels; track h.id) {
              <option [ngValue]="h.id">{{ h.name }}</option>
            }
          </select>
          <button class="btn btn-primary btn-sm" (click)="openCreate()" [disabled]="!selectedHotelId">+ Add Room</button>
        </div>

        @if (roomsLoading) {
          <div class="spinner-center"><div class="spinner"></div></div>
        } @else if (selectedHotelId && rooms.length === 0) {
          <div class="empty-state"><h3>No rooms for this hotel</h3></div>
        } @else if (rooms.length > 0) {
          <div class="glass-card-static animate-fade-in-up" style="overflow-x: auto;">
            <table class="data-table">
              <thead><tr><th>Room #</th><th>Type</th><th>Price/Night</th><th>Max Occupancy</th><th>Available</th><th>Amenities</th><th>Actions</th></tr></thead>
              <tbody>
                @for (room of rooms; track room.id) {
                  <tr>
                    <td style="font-weight: 500;">{{ room.roomNumber }}</td>
                    <td><span class="badge badge-gold">{{ room.type }}</span></td>
                    <td style="color: var(--gold);">\${{ room.pricePerNight }}</td>
                    <td>{{ room.maxOccupancy }}</td>
                    <td><span [class]="room.isAvailable ? 'badge badge-confirmed' : 'badge badge-cancelled'">{{ room.isAvailable ? 'Yes' : 'No' }}</span></td>
                    <td>{{ room.amenities.join(', ') | slice:0:40 }}</td>
                    <td>
                      <div style="display: flex; gap: 6px;">
                        <button class="btn btn-secondary btn-sm" (click)="openEdit(room)">Edit</button>
                        <button class="btn btn-danger btn-sm" (click)="deleteRoom(room.id)">Delete</button>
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
                <h3>{{ editingId ? 'Edit' : 'Create' }} Room</h3>
                <button class="modal-close" (click)="showModal = false">✕</button>
              </div>
              <div class="form-row">
                <div class="form-group"><label>Room Number</label><input class="form-control" [(ngModel)]="form.roomNumber" /></div>
                <div class="form-group">
                  <label>Type</label>
                  <select class="form-control" [(ngModel)]="form.type">
                    <option value="Standard">Standard</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Suite">Suite</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </div>
              <div class="form-group"><label>Description</label><textarea class="form-control" [(ngModel)]="form.description" rows="2"></textarea></div>
              <div class="form-row">
                <div class="form-group"><label>Price Per Night ($)</label><input type="number" class="form-control" [(ngModel)]="form.pricePerNight" /></div>
                <div class="form-group"><label>Max Occupancy</label><input type="number" class="form-control" [(ngModel)]="form.maxOccupancy" /></div>
              </div>
              <div class="form-group"><label>Image URL</label><input class="form-control" [(ngModel)]="form.imageUrl" /></div>
              <div class="form-group"><label>Amenities (comma separated)</label><input class="form-control" [(ngModel)]="amenitiesStr" placeholder="WiFi, TV, Mini Bar" /></div>
              @if (editingId) {
                <div class="form-group"><label><input type="checkbox" [(ngModel)]="form.isAvailable" /> Available</label></div>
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
export class ManageRooms implements OnInit {
  hotels: HotelDto[] = [];
  rooms: RoomDto[] = [];
  selectedHotelId = 0;
  roomsLoading = false;
  showModal = false;
  saving = false;
  editingId: number | null = null;
  amenitiesStr = '';

  form: any = { roomNumber: '', type: 'Standard', description: '', pricePerNight: 100, maxOccupancy: 2, imageUrl: '', isAvailable: true };

  constructor(
    private adminService: AdminService,
    private hotelService: HotelService,
    private roomService: RoomService,
    private notif: NotificationService
  ) {}

  ngOnInit(): void {
    this.hotelService.getAll().subscribe(data => this.hotels = data);
  }

  loadRooms(): void {
    if (!this.selectedHotelId) { this.rooms = []; return; }
    this.roomsLoading = true;
    this.roomService.getByHotel(this.selectedHotelId).subscribe({
      next: (data) => { this.rooms = data; this.roomsLoading = false; },
      error: () => { this.roomsLoading = false; }
    });
  }

  openCreate(): void {
    this.editingId = null;
    this.form = { roomNumber: '', type: 'Standard', description: '', pricePerNight: 100, maxOccupancy: 2, imageUrl: '', isAvailable: true };
    this.amenitiesStr = '';
    this.showModal = true;
  }

  openEdit(room: RoomDto): void {
    this.editingId = room.id;
    this.form = { ...room };
    this.amenitiesStr = room.amenities.join(', ');
    this.showModal = true;
  }

  save(): void {
    this.saving = true;
    const amenities = this.amenitiesStr.split(',').map(a => a.trim()).filter(a => a);
    if (this.editingId) {
      const dto: UpdateRoomDto = { ...this.form, amenities };
      this.adminService.updateRoom(this.editingId, dto).subscribe({
        next: () => { this.saving = false; this.showModal = false; this.notif.success('Room updated'); this.loadRooms(); },
        error: (err) => { this.saving = false; this.notif.error(err.error?.message || 'Update failed'); }
      });
    } else {
      const dto: CreateRoomDto = { ...this.form, hotelId: this.selectedHotelId, amenities };
      this.adminService.createRoom(dto).subscribe({
        next: () => { this.saving = false; this.showModal = false; this.notif.success('Room created'); this.loadRooms(); },
        error: (err) => { this.saving = false; this.notif.error(err.error?.message || 'Create failed'); }
      });
    }
  }

  deleteRoom(id: number): void {
    if (!confirm('Delete this room?')) return;
    this.adminService.deleteRoom(id).subscribe({
      next: () => { this.notif.success('Room deleted'); this.loadRooms(); },
      error: (err) => this.notif.error(err.error?.message || 'Delete failed')
    });
  }
}
