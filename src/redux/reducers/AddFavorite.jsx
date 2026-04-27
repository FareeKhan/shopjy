import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: [], // array of products
};

const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      const product = action.payload;
      const exists = state.favorites.find(item => item.id === product.id);
      if (exists) {
        state.favorites = state.favorites.filter(item => item.id !== product.id);
      } else {
        state.favorites.push(product);
      }
    },
    removeFromFavorites: (state, action) => {
      const productId = action.payload;
      state.favorites = state.favorites.filter(item => item.id !== productId);
    },

  },
});

export const { addToFavorites, removeFromFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;