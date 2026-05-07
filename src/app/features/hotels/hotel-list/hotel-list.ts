import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { HotelService } from '../../../core/services/hotel.service';
import { HotelDto, HotelSearchDto } from '../../../core/models/hotel.models';

@Component({
  selector: 'app-hotel-list',
  imports: [FormsModule, RouterLink, SlicePipe],
  templateUrl: './hotel-list.html',
  styleUrl: './hotel-list.css'
})
export class HotelList implements OnInit {
  hotels: HotelDto[] = [];
  loading = true;
  searchOpen = false;

  search: HotelSearchDto = {};

  constructor(private hotelService: HotelService) {}

  ngOnInit(): void {
    this.loadHotels();
  }

  loadHotels(): void {
    this.loading = true;
    this.hotelService.getAll().subscribe({
      next: (data) => {
        this.hotels = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    this.loading = true;
    this.hotelService.search(this.search).subscribe({
      next: (data) => {
        this.hotels = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  clearSearch(): void {
    this.search = {};
    this.loadHotels();
  }

  getStars(rating: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i < Math.round(rating) ? 1 : 0);
  }
}
