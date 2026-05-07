import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { BookingService } from '../../../core/services/booking.service';
import { NotificationService } from '../../../core/services/notification.service';
import { BookingDto, BookingStatus } from '../../../core/models/booking.models';

@Component({
  selector: 'app-my-bookings',
  imports: [RouterLink, DatePipe, TitleCasePipe],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.css'
})
export class MyBookings implements OnInit {
  bookings: BookingDto[] = [];
  loading = true;
  activeTab: 'all' | 'confirmed' | 'completed' | 'cancelled' = 'all';

  constructor(
    private bookingService: BookingService,
    private notif: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.loading = true;
    this.bookingService.getMyBookings().subscribe({
      next: (data) => {
        this.bookings = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  get filteredBookings(): BookingDto[] {
    if (this.activeTab === 'all') return this.bookings;
    const statusMap: Record<string, BookingStatus> = {
      'confirmed': BookingStatus.Confirmed,
      'completed': BookingStatus.Completed,
      'cancelled': BookingStatus.Cancelled
    };
    return this.bookings.filter(b => b.status === statusMap[this.activeTab]);
  }

  cancelBooking(id: number): void {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    this.bookingService.cancel(id).subscribe({
      next: () => {
        this.notif.success('Booking cancelled successfully');
        this.loadBookings();
      },
      error: (err) => {
        this.notif.error(err.error?.message || 'Unable to cancel booking');
      }
    });
  }

  getStatusClass(status: BookingStatus): string {
    switch (status) {
      case BookingStatus.Confirmed: return 'badge-confirmed';
      case BookingStatus.Cancelled: return 'badge-cancelled';
      case BookingStatus.Completed: return 'badge-completed';
      default: return '';
    }
  }

  getStatusLabel(status: BookingStatus): string {
    return BookingStatus[status] || 'Unknown';
  }

  getCount(tab: string): number {
    if (tab === 'all') return this.bookings.length;
    const statusMap: Record<string, BookingStatus> = {
      'confirmed': BookingStatus.Confirmed,
      'completed': BookingStatus.Completed,
      'cancelled': BookingStatus.Cancelled
    };
    return this.bookings.filter(b => b.status === statusMap[tab]).length;
  }
}
