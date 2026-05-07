import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { HotelDto, CreateHotelDto, HotelSearchDto } from '../models/hotel.models';

@Injectable({ providedIn: 'root' })
export class HotelService {
  private readonly apiUrl = `${environment.apiUrl}/hotels`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<HotelDto[]> {
    return this.http.get<HotelDto[]>(this.apiUrl);
  }

  getById(id: number): Observable<HotelDto> {
    return this.http.get<HotelDto>(`${this.apiUrl}/${id}`);
  }

  search(params: HotelSearchDto): Observable<HotelDto[]> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        httpParams = httpParams.set(key, value.toString());
      }
    });
    return this.http.get<HotelDto[]>(`${this.apiUrl}/search`, { params: httpParams });
  }

  create(dto: CreateHotelDto): Observable<HotelDto> {
    return this.http.post<HotelDto>(this.apiUrl, dto);
  }
}
