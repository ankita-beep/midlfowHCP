import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import chatReducer from '../features/chat/chatSlice';
import interactionReducer from '../features/interactions/interactionSlice';
import appointmentReducer from '../features/appointments/appointmentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    interactions: interactionReducer,
    appointments: appointmentReducer,
  },
});
