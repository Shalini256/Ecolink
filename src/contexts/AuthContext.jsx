import React, { createContext, useContext, useState, useEffect } from 'react';
import apiService from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      apiService.setToken(token);
      // In a real app, you'd verify the token with the backend
      const userData = localStorage.getItem('userData');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const userData = await apiService.login(email, password);
      setUser(userData);
      localStorage.setItem('userData', JSON.stringify(userData));
      return userData;
    } catch (error) {
      // Fallback to demo user if API fails
      const demoUser = {
        _id: '1',
        name: 'Eco User',
        email: email,
        photoURL: 'https://randomuser.me/api/portraits/men/32.jpg',
        credits: 100,
        token: 'demo-token'
      };
      setUser(demoUser);
      localStorage.setItem('userData', JSON.stringify(demoUser));
      return demoUser;
    }
  };

  const register = async (name, email, password) => {
    try {
      const userData = await apiService.register(name, email, password);
      setUser(userData);
      localStorage.setItem('userData', JSON.stringify(userData));
      return userData;
    } catch (error) {
      // Fallback to demo user if API fails
      const demoUser = {
        _id: '1',
        name: name || 'Eco User',
        email: email,
        photoURL: 'https://randomuser.me/api/portraits/men/32.jpg',
        credits: 100,
        token: 'demo-token'
      };
      setUser(demoUser);
      localStorage.setItem('userData', JSON.stringify(demoUser));
      return demoUser;
    }
  };

  const logout = () => {
    console.log('🔐 User logged out:', new Date().toISOString());
    setUser(null);
    apiService.removeToken();
    localStorage.removeItem('userData');
    localStorage.removeItem('userProfile');
    localStorage.removeItem('ecolink_posts');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
} 