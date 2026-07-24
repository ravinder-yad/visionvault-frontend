import React, { createContext, useContext } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  updateProfile,
} from '../redux/slices/authSlice';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const loginUser = async (email, password) => {
    dispatch(loginStart());
    try {
      // Mock login request with standard delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // Check if there is already a registered user in local storage
      const registeredUser = JSON.parse(localStorage.getItem('vv_registered_user'));
      
      let mockUser;
      if (registeredUser && registeredUser.email.toLowerCase() === email.toLowerCase()) {
        mockUser = {
          id: registeredUser.id,
          name: registeredUser.name,
          email: registeredUser.email,
          phone: registeredUser.phone || '9876543210',
          avatar: registeredUser.avatar,
          memberSince: '2026'
        };
      } else {
        // Default dummy user "Ravinder"
        mockUser = {
          id: 'usr-1234',
          name: email.toLowerCase() === 'ravinder@gmail.com' ? 'Ravinder' : 'Ravinder',
          email: email || 'ravinder@gmail.com',
          phone: '9876543210',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
          memberSince: '2026'
        };
      }

      const mockToken = 'vv_token_mock_12345';
      dispatch(loginSuccess({ user: mockUser, token: mockToken }));
      return { success: true };
    } catch (err) {
      dispatch(loginFailure(err.message));
      return { success: false, error: err.message };
    }
  };

  const registerUser = async (name, email, password) => {
    dispatch(loginStart());
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const mockUser = {
        id: 'usr-5678',
        name,
        email,
        phone: '9876543210',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        memberSince: '2026'
      };
      const mockToken = 'vv_token_mock_5678';
      
      // Save it to persistent list so login can access it
      localStorage.setItem('vv_registered_user', JSON.stringify(mockUser));
      
      dispatch(loginSuccess({ user: mockUser, token: mockToken }));
      return { success: true };
    } catch (err) {
      dispatch(loginFailure(err.message));
      return { success: false, error: err.message };
    }
  };

  const logoutUser = () => dispatch(logout());
  const updateProfileUser = (profileData) => dispatch(updateProfile(profileData));

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        error,
        login: loginUser,
        register: registerUser,
        logout: logoutUser,
        updateProfile: updateProfileUser,
      }}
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
