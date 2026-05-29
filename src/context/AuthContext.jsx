import { createContext, useContext, useState, useEffect } from 'react';

import API from '../utils/API';
import { Auth } from '../utils/Auth';

const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  // Initialize Authentication
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = Auth.getToken();

        // No token means user is not logged in
        if (!token) {
          return;
        }

        // Verify token and fetch current user
        const response = await API.get('/user/auth/me/');

        setUser(response.data);

        // Store latest user data
        localStorage.setItem('sootheu_user', JSON.stringify(response.data));
      } catch (error) {
        console.error('Authentication initialization failed:', error);

        // Invalid/expired token cleanup
        Auth.removeToken();

        localStorage.removeItem('sootheu_user');

        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login User
  const login = (data) => {
    /*
      Expected Backend Response:
      {
        tokens: {
          access: "...",
          refresh: "...",
      },
        user: {...}
      }
    */

    const { tokens, user } = data;

    // Store JWT token
    Auth.setToken(tokens.access);

    setUser(user);

    localStorage.setItem('sootheu_user', JSON.stringify(user));
  };

  // Logout User
  const logout = () => {
    // Remove token
    Auth.removeToken();

    // Remove persisted user
    localStorage.removeItem('sootheu_user');

    // Clear state
    setUser(null);
  };

  // Update User Data
  const updateUser = (updates) => {
    const updatedUser = {
      ...user,
      ...updates,
    };

    setUser(updatedUser);

    localStorage.setItem('sootheu_user', JSON.stringify(updatedUser));
  };

  // Role Checks
  const isAdmin = user?.role?.toString().toUpperCase() === 'ADMIN';

  const isTherapist = user?.role?.toString().toUpperCase() === 'THERAPIST';

  // Authentication Check
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        updateUser,
        isAdmin,
        isTherapist,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
