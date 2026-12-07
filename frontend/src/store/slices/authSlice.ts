import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { getLogin, getMe, getRegister } from "../../api/auth";
import type {
  AuthState,
  FieldErrors,
  LoginResponse,
  LoginType,
  MeResponse,
  RegisterResponse,
  RegisterType,
} from "../../type/authType";

export const fetchRegister = createAsyncThunk<
  RegisterResponse,
  RegisterType,
  { rejectValue: FieldErrors }
>("auth/fetchRegister", async (user_register, { rejectWithValue }) => {
  try {
    const response = await getRegister(user_register);
    return response.data;
  } catch (error: any) {
    if (error.response?.data?.errors) {
      return rejectWithValue(error.response?.data?.errors);
    }
    return rejectWithValue(error.response?.data?.error || "Fail to Register");
  }
});

export const fetchLogin = createAsyncThunk<
  LoginResponse,
  LoginType,
  { rejectValue: FieldErrors }
>("auth/fetchLogin", async (user_login, { rejectWithValue }) => {
  try {
    const response = await getLogin(user_login);
    return response.data;
  } catch (error: any) {
    if (error.response?.data.errors) {
      return rejectWithValue(error.response?.data?.errors);
    }
    return rejectWithValue(error.response?.data?.error || "Fail to Login");
  }
});

export const fetchMe = createAsyncThunk<
  MeResponse,
  void,
  { rejectValue: string }
>("auth/fetchMe", async (_, { rejectWithValue }) => {
  try {
    const response = await getMe();
    return response.data;
  } catch (error: any) {
    return rejectWithValue (error.data.response?.data?.error || "Session Expired");

  }
});

const initialState: AuthState = {
  user: null,
  loading: false,
  authLoading:Boolean(localStorage.getItem("token")),
  fielderrors: {},
  token: localStorage.getItem("token"),
  message: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;

      localStorage.removeItem("token");
    },
    clearFieldError: (state, action: PayloadAction<keyof FieldErrors>) => {
      delete state.fielderrors[action.payload];
    },
    clearStatus: (state) => {
      state.fielderrors = {};
      state.message = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchRegister.pending, (state) => {
        state.loading = true;
        state.fielderrors = {};
      })
      .addCase(fetchRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.fielderrors = {};
        state.message = action.payload.message;
      })
      .addCase(fetchRegister.rejected, (state, action) => {
        state.loading = false;
        state.fielderrors = action.payload ?? { general: "Regsiter Faild" };
      })



      .addCase(fetchLogin.pending, (state) => {
        state.loading = true;
        state.fielderrors = {};
        state.message = null;
      })

      .addCase(fetchLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.fielderrors = {};
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.message = action.payload.message;
        localStorage.setItem("token", action.payload.token);
      })

      .addCase(fetchLogin.rejected, (state, action) => {
        state.loading = false;
        state.message = null;
        state.fielderrors = action.payload ?? { general: "Login faild" };
      })


      .addCase(fetchMe.pending,(state)=>{
        state.authLoading=true;
      })

      .addCase(fetchMe.fulfilled,(state,action)=>{
        state.authLoading=false;
        state.user=action.payload.user;
      })

      .addCase(fetchMe.rejected,(state,action)=>{
        state.authLoading=false;
        state.user=null;
        state.token=null;
        localStorage.removeItem("token");
      })

  },
});
export const { logout, clearFieldError, clearStatus } = authSlice.actions;
export default authSlice.reducer;
