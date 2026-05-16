import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../api/client';

export const fetchProfile = createAsyncThunk('profile/fetch', async (_, { rejectWithValue }) => {
  try {
    const response = await apiClient.get('/api/v1/users/me');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: 'Không tải được hồ sơ' });
  }
});

export const updateProfile = createAsyncThunk('profile/update', async (payload, { rejectWithValue }) => {
  try {
    const response = await apiClient.put('/api/v1/users/me', payload);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: 'Cập nhật thất bại' });
  }
});

export const uploadAvatar = createAsyncThunk('profile/uploadAvatar', async (file, { rejectWithValue }) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    const response = await apiClient.post('/api/v1/users/me/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data || { message: 'Tải avatar thất bại' });
  }
});

const profileSlice = createSlice({
  name: 'profile',
  initialState: {
    data: null,
    loading: false,
    saving: false,
    error: null,
    message: null,
  },
  reducers: {
    clearProfileError: (state) => {
      state.error = null;
    },
    clearProfileMessage: (state) => {
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload?.code === 200) {
          state.data = action.payload.data;
        }
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Không tải được hồ sơ';
      })
      .addCase(updateProfile.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.saving = false;
        if (action.payload?.code === 200) {
          state.data = action.payload.data;
          state.message = 'Đã lưu thay đổi';
        }
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Cập nhật thất bại';
      })
      .addCase(uploadAvatar.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(uploadAvatar.fulfilled, (state, action) => {
        state.saving = false;
        if (action.payload?.code === 200) {
          state.data = action.payload.data;
          state.message = 'Đã cập nhật ảnh đại diện';
        }
      })
      .addCase(uploadAvatar.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload?.message || 'Tải avatar thất bại';
      });
  },
});

export const { clearProfileError, clearProfileMessage } = profileSlice.actions;
export default profileSlice.reducer;
