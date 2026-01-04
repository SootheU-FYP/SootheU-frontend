import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('sootheU_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (userData) => {
    const userWithRole = { ...userData, role: userData.role || 'user' };
    setUser(userWithRole);
    localStorage.setItem('sootheU_user', JSON.stringify(userWithRole));
  };

  const loginAsAdmin = (userData) => {
    const adminUser = { ...userData, role: 'admin' };
    setUser(adminUser);
    localStorage.setItem('sootheU_user', JSON.stringify(adminUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sootheU_user');
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('sootheU_user', JSON.stringify(updatedUser));
  };

  const isAdmin = user?.role === 'admin';
  const isTherapist = user?.role === 'therapist';

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, loginAsAdmin, logout, updateUser, isAdmin, isTherapist }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
