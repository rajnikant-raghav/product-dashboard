import { configureStore } from "@reduxjs/toolkit";
import productsSlice from "../features/products/productsSlice";
import favoritesSlice from "../features/favorites/favoritesSlice";

export const store = configureStore({
  reducer: {
    products: productsSlice,
    favorites: favoritesSlice,
  },
});
