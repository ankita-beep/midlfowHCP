import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axios';

export const fetchInteractions = createAsyncThunk('interactions/fetchInteractions', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/interactions');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const createInteraction = createAsyncThunk('interactions/createInteraction', async (interactionData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/interactions', interactionData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const interactionSlice = createSlice({
  name: 'interactions',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInteractions.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchInteractions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.detail || 'Failed to fetch interactions';
      })
      .addCase(createInteraction.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      });
  },
});

export default interactionSlice.reducer;
