import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../lib/api/client';

// Async thunks for API calls
export const fetchHealthCheck = createAsyncThunk(
  'api/fetchHealthCheck',
  async () => {
    const response = await apiClient.get('/api/health');
    return response.data;
  }
);

export const submitEnquiry = createAsyncThunk(
  'api/submitEnquiry',
  async (enquiryData, { rejectWithValue }) => {
    try {
      const response = await apiClient.post('/api/enquiries', enquiryData);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: error.message || 'Unable to submit the enquiry.' },
      );
    }
  }
);

// Additional API thunks can be added here without affecting existing code

const apiSlice = createSlice({
  name: 'api',
  initialState: {
    status: 'idle',
    healthCheck: null,
    submission: {
      status: 'idle',
      error: null,
    },
  },
  reducers: {},
  extraReducers: (builder) => {
    // Health check status
    builder
      .addCase(fetchHealthCheck.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchHealthCheck.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.healthCheck = action.payload;
      })
      .addCase(fetchHealthCheck.rejected, (state) => {
        state.status = 'failed';
      });

    // Enquiry submission status
    builder
      .addCase(submitEnquiry.pending, (state) => {
        state.submission.status = 'loading';
        state.submission.error = null;
      })
      .addCase(submitEnquiry.fulfilled, (state) => {
        state.submission.status = 'succeeded';
      })
      .addCase(submitEnquiry.rejected, (state, action) => {
        state.submission.status = 'failed';
        state.submission.error = action.payload;
      });
  },
});

export default apiSlice.reducer;
