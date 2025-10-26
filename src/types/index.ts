export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
}

export interface Locker {
  id: string;
  locker_number: string;
  location: string;
  status: 'available' | 'reserved' | 'maintenance';
  created_at: string;
  updated_at: string;
}

export interface Reservation {
  id: string;
  user?: User;
  locker?: Locker;
  user_name?: string;
  user_email?: string;
  locker_number?: string;
  locker_location?: string;
  reserved_until: string;
  status: 'active' | 'released' | 'expired';
  created_at: string;
  updated_at: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role?: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}