import React, { createContext, useContext, useState, useEffect } from 'react';
import userService from '../services/userService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Initialize role and user from localStorage if present
  const [role, setRole] = useState(() => localStorage.getItem('role') || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [userDetails, setUserDetails] = useState(() => {
    const savedUserDetails = localStorage.getItem('userDetails');
    return savedUserDetails ? JSON.parse(savedUserDetails) : null;
  });
  const [isLoadingUserDetails, setIsLoadingUserDetails] = useState(false);

  // Fetch user details after login
  const fetchUserDetails = async (userId, tenantId, token) => {
    if (!userId || !tenantId || !token) return;
    
    setIsLoadingUserDetails(true);
    try {
      const response = await userService.getUserProfile(userId, tenantId, token);
      if (response.success) {
        setUserDetails(response.data);
        localStorage.setItem('userDetails', JSON.stringify(response.data));
        console.log('✅ User details loaded:', response.data);
      } else {
        console.error('❌ Failed to load user details:', response.error);
      }
    } catch (error) {
      console.error('❌ Error loading user details:', error);
    } finally {
      setIsLoadingUserDetails(false);
    }
  };

  const login = (userRole, userData = null) => {
    setRole(userRole);
    setUser(userData);
    localStorage.setItem('role', userRole);
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Fetch user details if we have the required data
      if (userData.userId && userData.tenantId && userData.token) {
        fetchUserDetails(userData.userId, userData.tenantId, userData.token);
      }
    }
  };

  const logout = () => {
    setRole(null);
    setUser(null);
    setUserDetails(null);
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    localStorage.removeItem('userDetails');
    
    // Clear authentication tokens
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    
    // Clear Sage AI limits on logout
    try {
      localStorage.removeItem('sageAIRequests');
      console.log('🗑️ Sage AI limits cleared on logout');
    } catch (error) {
      console.warn('⚠️ Failed to clear Sage AI limits on logout:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      role, 
      user, 
      userDetails, 
      isLoadingUserDetails,
      login, 
      logout,
      fetchUserDetails 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
