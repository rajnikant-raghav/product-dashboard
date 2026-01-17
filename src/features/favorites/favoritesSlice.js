import { createSlice } from "@reduxjs/toolkit";

export const favoritesSlice = createSlice({
  name: "favorites",
  initialState: [],
  reducers: {
    setFavorites: (state, action) => {
      state.push(action.payload);
    },
    removeFavorite: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const { setFavorites, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
