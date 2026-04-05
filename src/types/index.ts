export type UserRole = 'USER' | 'DRIVER';

export type RideStatus = 'REQUESTED' | 'ACCEPTED' | 'STARTED' | 'COMPLETED' | 'CANCELLED';

export interface User {
  id: number;
  name: string;
  phone: string;
  role: UserRole;
}

export interface Driver {
  id: number;
  user: User;
  is_available: boolean;
  current_latitude: string;
  current_longitude: string;
  vehicle_type: string;
}

export interface Ride {
  id: number;
  user: User;
  driver?: Driver;
  pickup_latitude: string;
  pickup_longitude: string;
  drop_latitude: string;
  drop_longitude: string;
  distance: string;
  fare: string;
  status: RideStatus;
  payment_status: 'PENDING' | 'PAID';
  created_at: string;
  updated_at: string;
}

export interface FareEstimate {
  distance: number;
  fare: number;
}

export interface AuthResponse {
  message: string;
  user: User;
}
