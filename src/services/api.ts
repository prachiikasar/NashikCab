import { 
  AuthResponse, 
  FareEstimate, 
  Ride, 
  UserRole 
} from '../types';

// Mock data storage
let mockUser = {
  id: 1,
  name: 'Nashik Local',
  phone: '9876543210',
  role: 'USER' as UserRole
};

let mockRides: Ride[] = [
  {
    id: 101,
    user: mockUser,
    pickup_latitude: '20.0',
    pickup_longitude: '73.0',
    drop_latitude: '20.5',
    drop_longitude: '73.5',
    distance: '76.24',
    fare: '964.88',
    status: 'COMPLETED',
    payment_status: 'PAID',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

let activeRide: Ride | null = null;

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  login: async (phone: string, password: string): Promise<AuthResponse> => {
    await delay(800);
    return {
      message: "Login successful",
      user: { ...mockUser, phone }
    };
  },
  register: async (data: any): Promise<AuthResponse> => {
    await delay(1000);
    return {
      message: "User registered successfully",
      user: {
        id: Math.floor(Math.random() * 1000),
        name: data.name,
        phone: data.phone,
        role: data.role
      }
    };
  },
  logout: async () => {
    await delay(500);
    return { message: "Logout successful" };
  },
};

export const rideService = {
  estimateFare: async (pickup: any, drop: any): Promise<FareEstimate> => {
    await delay(500);
    const distance = 12.5;
    const fare = 50 + (distance * 12);
    return { distance, fare };
  },
  bookRide: async (pickup: any, drop: any): Promise<Ride> => {
    await delay(1000);
    activeRide = {
      id: Math.floor(Math.random() * 1000),
      user: mockUser,
      pickup_latitude: pickup.lat.toString(),
      pickup_longitude: pickup.lng.toString(),
      drop_latitude: drop.lat.toString(),
      drop_longitude: drop.lng.toString(),
      distance: '12.5',
      fare: '200',
      status: 'REQUESTED',
      payment_status: 'PENDING',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return activeRide;
  },
  getRideById: async (id: number): Promise<Ride> => {
    await delay(300);
    if (activeRide && activeRide.id === id) {
      // Simple simulation of status progression
      if (activeRide.status === 'REQUESTED') activeRide.status = 'ACCEPTED';
      else if (activeRide.status === 'ACCEPTED') activeRide.status = 'STARTED';
      else if (activeRide.status === 'STARTED') activeRide.status = 'COMPLETED';
      return activeRide;
    }
    return mockRides[0];
  },
  getRideHistory: async (): Promise<Ride[]> => {
    await delay(500);
    return activeRide ? [activeRide, ...mockRides] : mockRides;
  },
  acceptRide: async (id: number): Promise<Ride> => {
    await delay(500);
    if (activeRide) activeRide.status = 'ACCEPTED';
    return activeRide!;
  },
  startRide: async (id: number): Promise<Ride> => {
    await delay(500);
    if (activeRide) activeRide.status = 'STARTED';
    return activeRide!;
  },
  endRide: async (id: number): Promise<Ride> => {
    await delay(500);
    if (activeRide) {
      activeRide.status = 'COMPLETED';
      activeRide.payment_status = 'PAID';
    }
    return activeRide!;
  },
};

export const driverService = {
  updateAvailability: async (is_available: boolean) => {
    await delay(500);
    return { success: true };
  },
  updateLocation: async (lat: number, lng: number) => {
    await delay(300);
    return { success: true };
  },
  getProfile: async () => {
    await delay(500);
    return { id: 1, vehicle_type: 'sedan' };
  },
};

export default {};
