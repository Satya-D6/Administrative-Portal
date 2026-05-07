import { useState, useEffect } from 'react';
import axios from 'axios';

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('authToken');
      const adminData = localStorage.getItem('adminData');

      if (token && adminData) {
        try {
          const response = await axios.post(
            'http://localhost:5000/api/auth/verify',
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );

          if (response.data.valid) {
            setIsAuthenticated(true);
            setUser(JSON.parse(adminData));
          }
        } catch (error) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('adminData');
          setIsAuthenticated(false);
        }
      }

      setLoading(false);
    };

    verifyToken();
  }, []);

  return { isAuthenticated, loading, user };
};
