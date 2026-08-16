import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ardo_token');
    if (token) {
      api.get('/auth/me')
        .then(res => setUser(res.data.user))
        .catch(() => {
          localStorage.removeItem('ardo_token');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    localStorage.setItem('ardo_token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const registerCustomer = async (data) => {
    const res = await api.post('/auth/register-customer', data);
    localStorage.setItem('ardo_token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const registerBusiness = async (data) => {
    const res = await api.post('/auth/register-business', data);
    localStorage.setItem('ardo_token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('ardo_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, registerCustomer, registerBusiness, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
