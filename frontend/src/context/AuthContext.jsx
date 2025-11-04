import { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('token') || '');

  // ✅ Login function
  const login = async (email, password) => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/v1/login', {
        email,
        password,
      }, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });

      if (response.data.success) {
        const userData = response.data.user;
        const token = response.data.token;

        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', token);

        setUser(userData);
        setToken(token);

        // Redirect based on role
        if (userData.role === 'admin') {
          return { success: true, redirectTo: '/admin/dashboard' };
        } else {
          return { success: true, redirectTo: '/user/dashboard' };
        }
      } else {
        return { success: false, error: 'Login failed' };
      }
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Server error' };
    }
  };

  // ✅ Register function
  const register = async (formData) => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/v1/register', formData);

      if (response.data.success) {
        const userData = response.data.user;
        const token = response.data.token;

        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', token);

        setUser(userData);
        setToken(token);

        return { success: true };
      } else {
        return { success: false, error: 'Registration failed' };
      }
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Server error' };
    }
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setToken('');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
