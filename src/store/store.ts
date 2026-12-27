import {configureStore} from '@reduxjs/toolkit';
import products from '../features/products/presentation/redux/productsSlice';
import wishlist from '../features/wishlist/presentation/redux/wishlistSlice';
import cart from '../features/cart/presentation/redux/cartSlice';
import auth from '../features/auth/presentation/redux/authSlice';
export const store=configureStore({reducer:{products,wishlist,cart,auth}});
export type RootState=ReturnType<typeof store.getState>;export type AppDispatch=typeof store.dispatch;
