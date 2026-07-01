import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { CartItem, CartProduct } from '../utils/types';

// Async thunks
export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { getState }: any) => {
  const token = getState().user.token;
  if (!token) return null;
  const res = await fetch('http://localhost:8082/api/cart/get', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
});

export const addToCartAsync = createAsyncThunk('cart/addToCartAsync', async (product: CartProduct, { getState, dispatch }: any) => {
  const token = getState().user.token;
  if (!token) throw new Error('Not logged in');
  
  const res = await fetch('http://localhost:8082/api/cart/create', {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}` 
    },
    body: JSON.stringify({ productId: product.id })
  });
  const data = await res.json();
  if (data.success) {
    dispatch(addItem(product));
  }
  return data;
});

type InitialState = {
  cartItems: CartItem[];
  totalQuantity: number;
  totalAmount: number;
  billAmount: number;
  discount: number;
};

const initialState: InitialState = {
  cartItems: [],
  totalQuantity: 0,
  totalAmount: 0,
  billAmount: 0,
  discount: 0
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const newItem = action.payload as CartProduct;
      const existingItem = state.cartItems.find(
        (item) => item.product.id === newItem.id
      );
      if (existingItem) {
        existingItem.quantity++;
        existingItem.totalPrice = existingItem.billPrice + newItem.mrp;
        existingItem.discount = existingItem.discount + (newItem.mrp - newItem.price);
        existingItem.billPrice = existingItem.billPrice + newItem.price;
      } else {
        state.cartItems.push({
          product: newItem,
          quantity: 1,
          totalPrice: newItem.mrp,
          discount: newItem.mrp - newItem.price,
          billPrice: newItem.price
        });
      }
      state.totalQuantity++;
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + item.product.mrp * item.quantity,
        0
      );
      state.billAmount = state.cartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
      state.discount = state.cartItems.reduce(
        (total, item) => total + (item.product.mrp - item.product.price) * item.quantity,
        0
      );
    },
    removeItem: (state, action) => {
      const id = action.payload;
      const existingItem = state.cartItems.find(
        (item) => item.product.id === id
      );
      if (existingItem) {
        if (existingItem.quantity === 1) {
          state.cartItems = state.cartItems.filter(
            (item) => item.product.id !== id
          );
        } else {
          existingItem.quantity--;
          existingItem.totalPrice = existingItem.totalPrice - existingItem.product.mrp;
          existingItem.discount = existingItem.discount - (existingItem.product.mrp - existingItem.product.price);
          existingItem.billPrice = existingItem.billPrice - existingItem.product.price;
        }
      }
      state.totalQuantity--;
      state.totalAmount = state.cartItems.reduce(
        (total, item) => total + item.product.mrp * item.quantity,
        0
      );
      state.billAmount = state.cartItems.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
      state.discount = state.cartItems.reduce(
        (total, item) => total + (item.product.mrp - item.product.price) * item.quantity,
        0
      );
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCart.fulfilled, (state, action) => {
      if (action.payload && action.payload.success) {
        // Here we could sync the backend array to the local array.
        // For simplicity, we assume optimistic UI is sufficient for the demo, 
        // but in a production app we'd map action.payload.data to state.cartItems.
      }
    });
  }
});

export default cartSlice.reducer;
export const { addItem, removeItem } = cartSlice.actions;
