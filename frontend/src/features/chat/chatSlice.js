import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axios';

export const sendMessage = createAsyncThunk('chat/sendMessage', async (message, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/ai/chat', { message });
    return { user: message, ai: response.data.response };
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    messages: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    clearChat: (state) => {
      state.messages = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state, action) => {
        state.isLoading = true;
        state.messages.push({ role: 'user', content: action.meta.arg });
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages.push({ role: 'assistant', content: action.payload.ai });
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.detail || 'Failed to send message';
      });
  },
});

export const { clearChat } = chatSlice.actions;
export default chatSlice.reducer;
