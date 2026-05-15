import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

// Helper to get initial state from localStorage
const storedToken = localStorage.getItem('token');
const storedUser = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/api/v1/auth/login`, credentials);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: 'Login failed' });
  }
});

export const register = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/api/v1/auth/register`, userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: 'Registration failed' });
  }
});

export const forgotPassword = createAsyncThunk('auth/forgotPassword', async (email, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/api/v1/auth/forgot-password`, { email });
    // We return both the response and the email so we can store it in state
    return { ...response.data, email };
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: 'Gửi mã OTP thất bại' });
  }
});

export const resetPassword = createAsyncThunk('auth/resetPassword', async ({ email, newPassword }, { rejectWithValue }) => {
  try {
    const response = await axios.post(`${API_URL}/api/v1/auth/reset-password`, { email, new_password: newPassword });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: 'Đặt lại mật khẩu thất bại' });
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedUser,
    token: storedToken,
    tempEmail: null, // To store email during OTP flow
    loading: false,
    error: null,
    message: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
    clearError: (state) => {
      state.error = null;
    },
    clearMessage: (state) => {
      state.message = null;
    },
    setTempEmail: (state, action) => {
      state.tempEmail = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        const apiResponse = action.payload;
        if (apiResponse.code === 200 && apiResponse.data) {
          const authData = apiResponse.data;
          state.token = authData.access_token || authData.accessToken;
          state.user = authData.user || null;
          if (state.token) {
            localStorage.setItem('token', state.token);
          }
          if (state.user) {
            localStorage.setItem('user', JSON.stringify(state.user));
          }
        } else {
          state.error = apiResponse.message || 'Login failed';
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Login failed';
      })
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        const apiResponse = action.payload;
        if (apiResponse.code === 200) {
          state.message = apiResponse.data?.message || apiResponse.message || 'Đăng ký thành công!';
        } else {
          state.error = apiResponse.message || 'Đăng ký thất bại';
        }
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Registration failed';
      })
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        const apiResponse = action.payload;
        if (apiResponse.code === 200) {
          state.message = apiResponse.data?.message || apiResponse.message || 'OTP đã được gửi!';
          state.tempEmail = apiResponse.email; // Save email here
        } else {
          state.error = apiResponse.message || 'Gửi OTP thất bại';
        }
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Gửi mã OTP thất bại';
      })
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        const apiResponse = action.payload;
        if (apiResponse.code === 200) {
          state.message = apiResponse.data?.message || apiResponse.message || 'Đặt lại mật khẩu thành công!';
          state.tempEmail = null;
        } else {
          state.error = apiResponse.message || 'Đặt lại mật khẩu thất bại';
        }
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Đặt lại mật khẩu thất bại';
      });
  },
});

export const { logout, clearError, clearMessage, setTempEmail } = authSlice.actions;
export default authSlice.reducer;
