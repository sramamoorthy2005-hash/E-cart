import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts } from "../../api/products";
import type { ProductType, StateType } from "../../type/productType";

export const fetchProduct = createAsyncThunk<
  ProductType[],
  void,
  { rejectValue: string }
>("products/fetchProduct", async (_, { rejectWithValue }) => {
  try {
    const response = await getProducts();
    return response.data.products;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "fetch product error",
    );
  }
});

const initialState: StateType = {
  productItems: [],
  loading: false,
  error: null,
};
const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.productItems = action.payload;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
