import { createStore, applyMiddleware } from "redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistReducer, persistStore } from "redux-persist";
import { thunk } from "redux-thunk";
import { combineReducers } from "redux";
import favoriteSlice from './reducers/AddFavorite';
import CartProduct from './reducers/CartProduct';
import StoreAddress from './reducers/StoreAddress';
import Currency from './reducers/Currency';
import Language from './reducers/Language';

// Persist configuration
const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  //   whitelist: [ "auth","cartProducts",'addresses','favorite','mapData','similarProductsSlice'],
  whitelist: ['favorite', 'cart', 'address', 'currency', 'language'],
  blacklist: ['networkError'], // Don't persist network error state
};

const rootReducer = combineReducers({
  favorite: favoriteSlice,
  cart: CartProduct,
  address: StoreAddress,
  currency: Currency,
  language: Language,
})

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Create store with enhancers
const store = createStore(persistedReducer, applyMiddleware(thunk));

// Create the persistor
const persistor = persistStore(store);

export { store, persistor };