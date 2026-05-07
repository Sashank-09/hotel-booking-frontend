import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { BookingService } from '../../../core/services/booking.service';
import { BookingResponseDto, BookingStatus } from '../../../core/models/booking.models';

@Component({
  selector: 'app-booking-detail',
  imports: [RouterLink, DatePipe],
  templateUrl: './booking-detail.html',
  styleUrl: './booking-detail.css'
})
export class BookingDetail implements OnInit {
  booking: BookingResponseDto | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private bookingService: BookingService) {}

  ngOnInit(): void {
    const resNum = this.route.snapshot.paramMap.get('reservationNumber')!;
    this.bookingService.getByReservation(resNum).subscribe({
      next: (b) => { this.booking = b; this.loading = false; },
      error: () => { this.loading = false; }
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
}
