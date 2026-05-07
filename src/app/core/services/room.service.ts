import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RoomDto, RoomAvailabilityDto } from '../models/room.models';

@Injectable({ providedIn: 'root' })
export class RoomService {
  private readonly apiUrl = `${environment.apiUrl}/rooms`;

  constructor(private http: HttpClient) {}

  getByHotel(hotelId: number): Observable<RoomDto[]> {
    return this.http.get<RoomDto[]>(`${this.apiUrl}/hotel/${hotelId}`);
  }

  getById(id: number): Observable<RoomDto> {
    return this.http.get<RoomDto>(`${this.apiUrl}/${id}`);
  }

  getAvailable(params: RoomAvailabilityDto): Observable<RoomDto[]> {
    const httpParams = new HttpParams()
      .set('hotelId', params.hotelId.toString())
      .set('checkIn', params.checkIn)
      .set('checkOut', params.checkOut)
      .set('guests', params.guests.toString());
    return this.http.get<RoomDto[]>(`${this.apiUrl}/available`, { params: httpParams });
  }
}
