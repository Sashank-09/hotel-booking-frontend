import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { NotificationService } from '../../../core/services/notification.service';
import { BookingDto, BookingStatus } from '../../../core/models/booking.models';

@Component({
  selector: 'app-manage-bookings',
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './manage-bookings.html',
  styleUrl: './manage-bookings.css'
})
export class ManageBookings implements OnInit {
  bookings: BookingDto[] = [];
  loading = true;

  constructor(private adminService: AdminService, private notif: NotificationService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.adminService.getAllBookings().subscribe({
      next: (data) => { this.bookings = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  updateStatus(id: number, status: BookingStatus): void {
    this.adminService.updateBookingStatus(id, { status }).subscribe({
      next: () => { this.notif.success('Status updated'); this.load(); },
      error: (err) => this.notif.error(err.error?.message || 'Update failed')
    });
  }

  getStatusClass(s: BookingStatus): string {
    return s === 1 ? 'badge-confirmed' : s === 2 ? 'badge-cancelled' : 'badge-completed';
  }

  getStatusLabel(s: BookingStatus): string {
    return BookingStatus[s] || 'Unknown';
  }
}
