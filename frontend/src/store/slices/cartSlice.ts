import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addCartApi, updateCartApi } from "../../api/cart";
import type {
  addCartResponse,
  CartStateType,
  CartType,
} from "../../type/cartType";

export const addCart = createAsyncThunk<
  addCartResponse,
  CartType,
  { rejectValue: string }
>("cart/addCart", async (addCart_data, { rejectWithValue }) => {
  try {
    const response = await addCartApi(addCart_data);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.error || "Failed to add product to cart",
    );
  }
});

export const updateCart = createAsyncThunk<
  addCartResponse,
  CartType,
  { rejectValue: string }
>("cart/update_cart", async (updateCart_data, { rejectWithValue }) => {
  try {
    const response = await updateCartApi(updateCart_data);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.error || "faild to update cart ",
    );
  }
});

const initialState: CartStateType = {
  cart: [],
  total_items: 0,
  total_price: 0,
  loading: false,
  error: null,
  message: null,
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addCart.pending, (state) => {
        state.loading = true;
        state.message = null;
        state.error = null;
      })
      .addCase(addCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload.cart;
        state.total_items = action.payload.total_items;
        state.total_price = action.payload.total_price;
        state.message = action.payload.message;
        state.error = null;
      })
      .addCase(addCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })


      .addCase(updateCart.pending,(state)=>{
        state.loading=true;
        state.message=null;
        state.error=null;
      })
      .addCase(updateCart.fulfilled,(state,action)=>{
        state.loading=false;
        state.cart = action.payload.cart;
        state.total_items = action.payload.total_items;
        state.total_price = action.payload.total_price;
        state.message=action.payload.message;
        state.error = null;
      })
      .addCase(updateCart.rejected,(state,action)=>{
        state.error=action.payload;
        state.loading=false;
      })
  },
});

export default cartSlice.reducer;
