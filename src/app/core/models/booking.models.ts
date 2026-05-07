export enum BookingStatus {
  Confirmed = 1,
  Cancelled = 2,
  Completed = 3
}

export interface BookingDto {
  id: number;
  reservationNumber: string;
  hotelName: string;
  roomType: string;
  roomNumber: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  totalAmount: number;
  discountAmount: number;
  promoCode: string | null;
  status: BookingStatus;
  loyaltyPointsEarned: number;
  createdAt: string;
}

export interface BookingResponseDto {
  id: number;
  reservationNumber: string;
  hotelName: string;
  roomType: string;
  roomNumber: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  totalAmount: number;
  discountAmount: number;
  promoCode: string | null;
  status: BookingStatus;
  loyaltyPointsEarned: number;
  specialRequests: string;
  createdAt: string;
}

export interface CreateBookingDto {
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  promoCode?: string;
  specialRequests: string;
}

export interface UpdateBookingStatusDto {
  status: BookingStatus;
}
