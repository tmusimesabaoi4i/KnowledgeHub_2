import { create } from 'zustand';
import type { CurrentUser } from '@/models/user';

interface CurrentUserState {
  user: CurrentUser;
  isAdmin: boolean;
  setUser: (user: CurrentUser) => void;
  toggleAdminMode: () => void;
}

const defaultUser: CurrentUser = {
  email: 'user@example.com',
  displayName: 'テストユーザー',
  isAdmin: false,
};

export const useCurrentUser = create<CurrentUserState>((set) => ({
  user: defaultUser,
  isAdmin: false,
  setUser: (user) => set({ user, isAdmin: user.isAdmin }),
  toggleAdminMode: () => set((state) => ({ isAdmin: !state.isAdmin })),
}));
