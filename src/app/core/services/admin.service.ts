import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AdminDashboardDto, AdminUserDto } from '../models/admin.models';
import { HotelDto, UpdateHotelDto } from '../models/hotel.models';
import { RoomDto, CreateRoomDto, UpdateRoomDto } from '../models/room.models';
import { BookingDto, UpdateBookingStatusDto } from '../models/booking.models';
import { CreatePromotionDto, UpdatePromotionDto, PromoCodeDto } from '../models/promotion.models';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}

  // Dashboard
  getDashboard(): Observable<AdminDashboardDto> {
    return this.http.get<AdminDashboardDto>(`${this.apiUrl}/dashboard`);
  }

  // Users
  getAllUsers(): Observable<AdminUserDto[]> {
    return this.http.get<AdminUserDto[]>(`${this.apiUrl}/users`);
  }

  deleteUser(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${userId}`);
  }

  // Hotels
  updateHotel(id: number, dto: UpdateHotelDto): Observable<HotelDto> {
    return this.http.put<HotelDto>(`${this.apiUrl}/hotels/${id}`, dto);
  }

  deleteHotel(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/hotels/${id}`);
  }

  // Rooms
  createRoom(dto: CreateRoomDto): Observable<RoomDto> {
    return this.http.post<RoomDto>(`${this.apiUrl}/rooms`, dto);
  }

  updateRoom(id: number, dto: UpdateRoomDto): Observable<RoomDto> {
    return this.http.put<RoomDto>(`${this.apiUrl}/rooms/${id}`, dto);
  }

  deleteRoom(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/rooms/${id}`);
  }

  // Bookings
  getAllBookings(): Observable<BookingDto[]> {
    return this.http.get<BookingDto[]>(`${this.apiUrl}/bookings`);
  }

  updateBookingStatus(id: number, dto: UpdateBookingStatusDto): Observable<BookingDto> {
    return this.http.patch<BookingDto>(`${this.apiUrl}/bookings/${id}/status`, dto);
  }

  // Promotions
  createPromotion(dto: CreatePromotionDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/promotions`, dto);
  }

  updatePromotion(id: number, dto: UpdatePromotionDto): Observable<any> {
    return this.http.put(`${this.apiUrl}/promotions/${id}`, dto);
  }

  deletePromotion(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/promotions/${id}`);
  }
}
