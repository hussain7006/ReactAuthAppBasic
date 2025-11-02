import { create } from 'zustand';

/**
 * Zustand store for managing authentication state
 * - Persists user data to localStorage
 * - Provides login/logout functions
 * - Tracks authentication status
 */
const useAuthStore = create((set, get) => ({
  // User object (null when logged out)
  user: JSON.parse(localStorage.getItem('user')) || null,

  // Derived boolean: true if user exists
  isAuthenticated: !!JSON.parse(localStorage.getItem('user')),

  /**
   * Login function - saves user to state and localStorage
   * @param {Object} userData - User object with name, email, etc.
   */
  login: (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    set({ user: userData, isAuthenticated: true });
  },

  /**
   * Logout function - clears user from state and localStorage
   */
  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false });
  },
}));

export default useAuthStore;
