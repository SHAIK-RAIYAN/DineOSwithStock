import { create } from 'zustand';

export type UserRole = 'WAITER' | 'CASHIER' | 'CHEF' | 'STORE_KEEPER' | 'FB_MANAGER' | 'PURCHASE_MANAGER';

interface AuthState {
  role: UserRole | null;
  outletId: string | null;
  propertyId: string | null;
  setAuth: (role: UserRole, outletId?: string | null, propertyId?: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  role: null,
  outletId: null,
  propertyId: null,
  setAuth: (role, outletId = null, propertyId = null) => set({ role, outletId, propertyId }),
  logout: () => set({ role: null, outletId: null, propertyId: null }),
}));
