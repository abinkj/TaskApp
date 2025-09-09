import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { saveAuth, loadAuth, clearAuth } from "../services/storage";

type AuthState={
    isLoggedIn: boolean,
    token: string| null,
    email: string| null,
    isLoading: boolean,
};

const initialState: AuthState={
    isLoggedIn:false,
    token:null,
    email:null,
    isLoading: true,
};

// Async thunk to restore auth state from storage
export const restoreAuth = createAsyncThunk(
  'auth/restoreAuth',
  async () => {
    const authData = await loadAuth();
    return authData;
  }
);

// Async thunk for login with persistence
export const loginWithPersistence = createAsyncThunk(
  'auth/loginWithPersistence',
  async ({ token, email }: { token: string; email: string }) => {
    await saveAuth(token, email);
    return { token, email };
  }
);

// Async thunk for logout with persistence
export const logoutWithPersistence = createAsyncThunk(
  'auth/logoutWithPersistence',
  async () => {
    await clearAuth();
  }
);

const authSlice= createSlice({
    name: 'auth',
    initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<{ token: string; email: string }>) {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.email = action.payload.email;
    },
    logout(state) {
      state.isLoggedIn = false;
      state.token = null;
      state.email = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreAuth.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(restoreAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.isLoggedIn = true;
          state.token = action.payload.token;
          state.email = action.payload.email;
        }
      })
      .addCase(restoreAuth.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(loginWithPersistence.fulfilled, (state, action) => {
        state.isLoggedIn = true;
        state.token = action.payload.token;
        state.email = action.payload.email;
      })
      .addCase(logoutWithPersistence.fulfilled, (state) => {
        state.isLoggedIn = false;
        state.token = null;
        state.email = null;
      });
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;