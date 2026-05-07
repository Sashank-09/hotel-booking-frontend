export interface RoomDto {
  id: number;
  hotelId: number;
  roomNumber: string;
  type: string;
  description: string;
  pricePerNight: number;
  maxOccupancy: number;
  imageUrl: string;
  isAvailable: boolean;
  amenities: string[];
}

export interface CreateRoomDto {
  hotelId: number;
  roomNumber: string;
  type: string;
  description: string;
  pricePerNight: number;
  maxOccupancy: number;
  imageUrl: string;
  amenities: string[];
}

export interface UpdateRoomDto {
  roomNumber: string;
  type: string;
  description: string;
  pricePerNight: number;
  maxOccupancy: number;
  imageUrl: string;
  isAvailable: boolean;
  amenities: string[];
}

export interface RoomAvailabilityDto {
  hotelId: number;
  checkIn: string;
  checkOut: string;
  guests: number;
}
