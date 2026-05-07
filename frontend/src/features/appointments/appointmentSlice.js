import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axios';

export const fetchAppointments = createAsyncThunk('appointments/fetchAppointments', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/appointments');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const appointmentSlice = createSlice({
  name: 'appointments',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAppointments.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAppointments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchAppointments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.detail || 'Failed to fetch appointments';
      });
  },
});

export default appointmentSlice.reducer;
