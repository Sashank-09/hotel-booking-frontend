export interface AdminDashboardDto {
  totalHotels: number;
  totalRooms: number;
  totalBookings: number;
  totalUsers: number;
  activeBookings: number;
  cancelledBookings: number;
  totalRevenue: number;
  totalPromotions: number;
  recentBookings: RecentBookingDto[];
}

export interface RecentBookingDto {
  reservationNumber: string;
  userName: string;
  hotelName: string;
  totalAmount: number;
  status: string;
  createdAt: string;
}

export interface AdminUserDto {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: string;
  loyaltyPoints: number;
  totalBookings: number;
  createdAt: string;
}
