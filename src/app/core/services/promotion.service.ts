import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PromoCodeDto, ApplyPromoDto, PromoResultDto } from '../models/promotion.models';

@Injectable({ providedIn: 'root' })
export class PromotionService {
  private readonly apiUrl = `${environment.apiUrl}/promotions`;

  constructor(private http: HttpClient) {}

  getActive(): Observable<PromoCodeDto[]> {
    return this.http.get<PromoCodeDto[]>(this.apiUrl);
  }

  apply(dto: ApplyPromoDto): Observable<PromoResultDto> {
    return this.http.post<PromoResultDto>(`${this.apiUrl}/apply`, dto);
  }
}
