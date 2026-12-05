export type FoodCategory =
  | 'all'
  | 'tandoori'
  | 'bbq'
  | 'biryani'
  | 'rolls'
  | 'kebabs'
  | 'curries'
  | 'chinese'
  | 'naan';

export interface MenuItem {
  id: string;
  name: string;
  hindiName?: string;
  category: FoodCategory;
  categoryLabel: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  isVeg: boolean;
  spiceLevel: 'Mild' | 'Medium' | 'Fiery Desi';
  tag?: 'Chef Special' | 'Bestseller' | 'Tandoor Signature' | 'Slow Cooked' | 'Wok Fired';
  image: string;
  tandoorTemp?: string;
  cookTime?: string;
  ingredients?: string[];
  calories?: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  spiceLevelChoice?: string;
  notes?: string;
}

export interface ReservationDetails {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: 'Indoor Clay Tandoor View' | 'Charcoal Garden Patio' | 'Private Maharaja Dining';
  specialRequests?: string;
}

export type UserRole = 'developer' | 'owner' | 'chef' | 'manager' | 'dispatcher' | 'guest';

export interface StaffAllowlistEntry {
  id: string;
  name: string;
  role: UserRole;
  roleLabel: string;
  authType: 'gmail' | 'staff_id' | 'both';
  gmail?: string;
  staffId?: string;
  pin?: string;
  permissions: {
    canEditMenu: boolean;
    canManageReservations: boolean;
    canViewOrders: boolean;
    canManageTeam: boolean;
  };
  createdAt: string;
  status: 'active' | 'revoked';
}

export interface AuthenticatedSession {
  user: StaffAllowlistEntry;
  method: 'gmail' | 'staff_id';
  loginTimestamp: string;
  token: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  permissions: {
    canEditMenu: boolean;
    canManageReservations: boolean;
    canViewOrders: boolean;
    canManageTeam: boolean;
  };
  invitedAt: string;
  status: 'active' | 'pending';
  accessLink: string;
}
