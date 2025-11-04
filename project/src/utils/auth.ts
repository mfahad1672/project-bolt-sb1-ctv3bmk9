import { User } from '../types';

// Mock authentication - replace with real backend
export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem('currentUser');
  return stored ? JSON.parse(stored) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('currentUser');
  }
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const login = async (email: string, password: string): Promise<User> => {
  // Mock login - replace with real API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (email === 'admin@invoicegen.com' && password === 'admin123') {
    const adminUser: User = {
      id: 'admin-1',
      email: 'admin@invoicegen.com',
      name: 'Admin User',
      isPremium: true,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    setCurrentUser(adminUser);
    return adminUser;
  }
  
  const user: User = {
    id: `user-${Date.now()}`,
    email,
    name: email.split('@')[0],
    isPremium: false,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  };
  
  setCurrentUser(user);
  return user;
};

export const register = async (email: string, password: string, name: string): Promise<User> => {
  // Mock registration - replace with real API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const user: User = {
    id: `user-${Date.now()}`,
    email,
    name,
    isPremium: false,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  };
  
  setCurrentUser(user);
  return user;
};

export const logout = () => {
  setCurrentUser(null);
};

export const isAdmin = (): boolean => {
  const user = getCurrentUser();
  return user?.email === 'admin@invoicegen.com';
};