import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import educationReducer from './educationSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    education: educationReducer,
  },
});