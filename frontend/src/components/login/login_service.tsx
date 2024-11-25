'use client';

import { useState, useEffect } from 'react';

interface LoginService {
  isLoggedIn: boolean;
  handleLoginLogout: () => void;
  checkLoginStatus: () => void;
}

export const useLoginService = (): LoginService => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const checkLoginStatus = () => {
    const userData = sessionStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setIsLoggedIn(user.isLoggedIn);
      } catch (error) {
        console.error('Failed to parse user data:', error);
        setIsLoggedIn(false);
        sessionStorage.removeItem('user'); // Clear corrupted data
      }
    } else {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const handleLoginLogout = () => {
    if (isLoggedIn) {
      // Clear session storage on logout
      sessionStorage.removeItem('user');
      setIsLoggedIn(false);
    } else {
      setIsLoggedIn(true);
    }
  };

  return {
    isLoggedIn,
    handleLoginLogout,
    checkLoginStatus
  };
};
