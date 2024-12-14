'use client';

import { useState, useEffect } from 'react';

interface LoginService {
  isLoggedIn: boolean;
  userId: number | null;
  handleLoginLogout: () => void;
  checkLoginStatus: () => void;
}

export const useLoginService = (): LoginService => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState<number | null>(null);

  const checkLoginStatus = () => {
    const userData = sessionStorage.getItem('user');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setIsLoggedIn(user.isLoggedIn);
        setUserId(user.userId !== undefined ? user.userId : null); // Check for undefined
      } catch (error) {
        console.error('Failed to parse user data:', error);
        setIsLoggedIn(false);
        setUserId(null);
        sessionStorage.removeItem('user'); // Clear corrupted data
      }
    } else {
      setIsLoggedIn(false);
      setUserId(null);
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
      setUserId(null);
    } else {
      const userData = sessionStorage.getItem('user');
      if (userData) {
        try {
          const user = JSON.parse(userData);
          setUserId(user.userId !== undefined ? user.userId : null); // Check for undefined
        } catch (error) {
          console.error('Failed to parse user data:', error);
          setUserId(null);
        }
      }
      setIsLoggedIn(true);
    }
  };

  // Ensure userId is correct when using useLoginService
  useEffect(() => {
    if (isLoggedIn && userId === null) {
      const userData = sessionStorage.getItem('user');
      if (userData) {
        try {
          const user = JSON.parse(userData);
          setUserId(user.userId !== undefined ? user.userId : null); // Check for undefined
        } catch (error) {
          console.error('Failed to parse user data:', error);
          setUserId(null);
        }
      }
    }
  }, [isLoggedIn, userId]);

  return {
    isLoggedIn,
    userId,
    handleLoginLogout,
    checkLoginStatus
  };
};
