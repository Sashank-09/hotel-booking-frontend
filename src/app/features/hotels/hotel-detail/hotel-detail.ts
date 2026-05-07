import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe, SlicePipe } from '@angular/common';
import { HotelService } from '../../../core/services/hotel.service';
import { RoomService } from '../../../core/services/room.service';
import { BookingService } from '../../../core/services/booking.service';
import { PromotionService } from '../../../core/services/promotion.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { HotelDto } from '../../../core/models/hotel.models';
import { RoomDto } from '../../../core/models/room.models';

@Component({
  selector: 'app-hotel-detail',
  imports: [FormsModule, RouterLink, DatePipe, CurrencyPipe, SlicePipe],
  templateUrl: './hotel-detail.html',
  styleUrl: './hotel-detail.css'
})
export class HotelDetail implements OnInit {
  hotel: HotelDto | null = null;
  rooms: RoomDto[] = [];
  loading = true;
  roomsLoading = false;

  // Availability check
  checkIn = '';
  checkOut = '';
  guests = 2;
  availableRooms: RoomDto[] = [];
  checkedAvailability = false;

  // Booking
  showBookingModal = false;
  selectedRoom: RoomDto | null = null;
  promoCode = '';
  specialRequests = '';
  bookingLoading = false;
  promoResult: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hotelService: HotelService,
    private roomService: RoomService,
    private bookingService: BookingService,
    private promotionService: PromotionService,
    public auth: AuthService,
    private notif: NotificationService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.hotelService.getById(id).subscribe({
      next: (hotel) => {
        this.hotel = hotel;
        this.loading = false;
        this.loadRooms(id);
      },
      error: () => {
        this.loading = false;
        this.notif.error('Hotel not found');
      }
    });
  }

  loadRooms(hotelId: number): void {
    this.roomsLoading = true;
    this.roomService.getByHotel(hotelId).subscribe({
      next: (rooms) => {
        this.rooms = rooms;
        this.roomsLoading = false;
      },
      error: () => { this.roomsLoading = false; }
    });
  }

  checkAvailability(): void {
    if (!this.checkIn || !this.checkOut || !this.hotel) {
      this.notif.warning('Please select check-in and check-out dates');
      return;
    }
    this.roomsLoading = true;
    this.roomService.getAvailable({
      hotelId: this.hotel.id,
      checkIn: this.checkIn,
      checkOut: this.checkOut,
      guests: this.guests
    }).subscribe({
      next: (rooms) => {
        this.availableRooms = rooms;
        this.checkedAvailability = true;
        this.roomsLoading = false;
      },
      error: (err) => {
        this.roomsLoading = false;
        this.notif.error(err.error?.message || 'Failed to check availability');
      }
    });
  }

  openBooking(room: RoomDto): void {
    if (!this.auth.isLoggedIn()) {
      this.notif.warning('Please sign in to make a booking');
      this.router.navigate(['/login']);
      return;
    }
    if (!this.checkIn || !this.checkOut) {
      this.notif.warning('Please select dates first');
      return;
    }
    this.selectedRoom = room;
    this.showBookingModal = true;
    this.promoCode = '';
    this.promoResult = null;
  }

  applyPromo(): void {
    if (!this.promoCode || !this.selectedRoom) return;
    const nights = this.getNights();
    const amount = this.selectedRoom.pricePerNight * nights;
    this.promotionService.apply({ code: this.promoCode, originalAmount: amount }).subscribe({
      next: (res) => {
        this.promoResult = res;
        if (res.isValid) this.notif.success(`Promo applied! Save $${res.discountAmount.toFixed(2)}`);
        else this.notif.warning(res.message);
      },
      error: (err) => {
        this.notif.error(err.error?.message || 'Invalid promo code');
      }
    });
  }

  confirmBooking(): void {
    if (!this.selectedRoom) return;
    this.bookingLoading = true;
    this.bookingService.create({
      roomId: this.selectedRoom.id,
      checkInDate: this.checkIn,
      checkOutDate: this.checkOut,
      numberOfGuests: this.guests,
      promoCode: this.promoCode || undefined,
      specialRequests: this.specialRequests
    }).subscribe({
      next: (res) => {
        this.bookingLoading = false;
        this.showBookingModal = false;
        this.notif.success(`Booking confirmed! Reservation: ${res.reservationNumber}`);
        this.router.navigate(['/bookings']);
      },
      error: (err) => {
        this.bookingLoading = false;
        this.notif.error(err.error?.message || 'Booking failed');
      }
    });
  }

  getNights(): number {
    if (!this.checkIn || !this.checkOut) return 1;
    const diff = new Date(this.checkOut).getTime() - new Date(this.checkIn).getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  getTotalAmount(): number {
    if (!this.selectedRoom) return 0;
    return this.selectedRoom.pricePerNight * this.getNights();
  }

  getFinalAmount(): number {
    if (this.promoResult?.isValid) return this.promoResult.finalAmount;
    return this.getTotalAmount();
  }

  getStars(rating: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(rating) ? 1 : 0);
  }

  getDisplayRooms(): RoomDto[] {
    return this.checkedAvailability ? this.availableRooms : this.rooms;
  }
}
