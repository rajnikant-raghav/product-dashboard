import { createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "./productsThunks";
export const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle",
    search: "",
    sort: "none",
    category: "all",
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setSort: (state, action) => {
      state.sort = action.payload;
    },
    setCategory: (state, action) => {
      state.category = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "success";
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = "failed";
      });
  },
});
export const { setCategory, setSearch, setSort } = productsSlice.actions;
export default productsSlice.reducer;
