import { User } from '@/types';

const AUTH_KEY = 'bookworm_auth_user';

export const authService = {
  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : null;
  },

  setCurrentUser: (user: User): void => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  },

  logout: (): void => {
    localStorage.removeItem(AUTH_KEY);
  }
};
