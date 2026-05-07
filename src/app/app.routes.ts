import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  // Public
  { path: '', loadComponent: () => import('./features/hotels/hotel-list/hotel-list').then(m => m.HotelList) },
  { path: 'hotels/:id', loadComponent: () => import('./features/hotels/hotel-detail/hotel-detail').then(m => m.HotelDetail) },

  // Auth
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register').then(m => m.Register) },
  { path: 'forgot-password', loadComponent: () => import('./features/auth/forgot-password/forgot-password').then(m => m.ForgotPassword) },
  { path: 'reset-password', loadComponent: () => import('./features/auth/reset-password/reset-password').then(m => m.ResetPassword) },

  // User (protected)
  { path: 'bookings', loadComponent: () => import('./features/bookings/my-bookings/my-bookings').then(m => m.MyBookings), canActivate: [authGuard] },
  { path: 'bookings/:reservationNumber', loadComponent: () => import('./features/bookings/booking-detail/booking-detail').then(m => m.BookingDetail), canActivate: [authGuard] },
  { path: 'profile', loadComponent: () => import('./features/profile/profile/profile').then(m => m.Profile), canActivate: [authGuard] },
  { path: 'loyalty', loadComponent: () => import('./features/profile/loyalty/loyalty').then(m => m.Loyalty), canActivate: [authGuard] },

  // Admin (protected)
  { path: 'admin', loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.AdminDashboard), canActivate: [adminGuard] },
  { path: 'admin/users', loadComponent: () => import('./features/admin/manage-users/manage-users').then(m => m.ManageUsers), canActivate: [adminGuard] },
  { path: 'admin/hotels', loadComponent: () => import('./features/admin/manage-hotels/manage-hotels').then(m => m.ManageHotels), canActivate: [adminGuard] },
  { path: 'admin/rooms', loadComponent: () => import('./features/admin/manage-rooms/manage-rooms').then(m => m.ManageRooms), canActivate: [adminGuard] },
  { path: 'admin/bookings', loadComponent: () => import('./features/admin/manage-bookings/manage-bookings').then(m => m.ManageBookings), canActivate: [adminGuard] },
  { path: 'admin/promotions', loadComponent: () => import('./features/admin/manage-promotions/manage-promotions').then(m => m.ManagePromotions), canActivate: [adminGuard] },

  // Fallback
  { path: '**', redirectTo: '' }
];
