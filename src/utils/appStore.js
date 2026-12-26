import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import { loadCart, saveCart } from './cartStorage';

const savedCart = loadCart();
const appStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: savedCart ? { cart: savedCart } : undefined,
});

let lastItems = appStore.getState().cart.items;
appStore.subscribe(() => {
  const { cart } = appStore.getState();
  if (cart.items === lastItems) return;
  lastItems = cart.items;
  saveCart(cart);
});

export default appStore;
