import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoyaltyDto } from '../models/loyalty.models';

@Injectable({ providedIn: 'root' })
export class LoyaltyService {
  private readonly apiUrl = `${environment.apiUrl}/loyalty`;

  constructor(private http: HttpClient) {}

  getMySummary(): Observable<LoyaltyDto> {
    return this.http.get<LoyaltyDto>(`${this.apiUrl}/my`);
  }
}
