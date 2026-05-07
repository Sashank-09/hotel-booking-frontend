export interface HotelDto {
  id: number;
  name: string;
  description: string;
  location: string;
  city: string;
  country: string;
  imageUrl: string;
  starRating: number;
  totalRooms: number;
  startingPrice: number;
}

export interface CreateHotelDto {
  name: string;
  description: string;
  location: string;
  city: string;
  country: string;
  imageUrl: string;
  starRating: number;
}

export interface UpdateHotelDto {
  name: string;
  description: string;
  location: string;
  city: string;
  country: string;
  imageUrl: string;
  starRating: number;
  isActive: boolean;
}

export interface HotelSearchDto {
  city?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  amenity?: string;
}
