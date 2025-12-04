import { createSlice } from "@reduxjs/toolkit";

const loadCartFromStorage = () => {
  try {
    const data = localStorage.getItem("cart");
    const parsedData = data
      ? JSON.parse(data)
      : { items: [], totalQuantity: 0, totalPrice: 0, discount: 0 };

    return parsedData;
  } catch (error) {
    return { items: [], totalQuantity: 0, totalPrice: 0, discount: 0 };
  }
};

const initialState = loadCartFromStorage();

const saveCartToStorage = (state) => {
  try {
    localStorage.setItem(
      "cart",
      JSON.stringify({
        items: state.items,
        totalQuantity: state.totalQuantity,
        totalPrice: state.totalPrice,
        discount: state.discount,
      })
    );
  } catch (error) {}
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, name, price, image, quantity = 1 } = action.payload;

      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ id, name, price, image, quantity });
      }

      state.totalQuantity += quantity;
      state.totalPrice += price * quantity;

      saveCartToStorage(state);
    },

    removeFromCart: (state, action) => {
      const itemToRemove = state.items.find(
        (item) => item.id === action.payload
      );
      if (itemToRemove) {
        state.totalQuantity -= itemToRemove.quantity;
        state.totalPrice -= itemToRemove.price * itemToRemove.quantity;
        state.items = state.items.filter((item) => item.id !== action.payload);
      }

      saveCartToStorage(state);
    },
    updateQuantity: (state, action) => {
      const { id, type, quantity } = action.payload;
      const item = state.items.find((item) => item.id === id);

      if (item) {
        if (type === "increase") {
          item.quantity += 1;
          state.totalQuantity += 1;
          state.totalPrice += item.price;
        } else if (type === "decrease" && item.quantity > 1) {
          item.quantity -= 1;
          state.totalQuantity -= 1;
          state.totalPrice -= item.price;
        } else if (type === "manual" && quantity > 0) {
          const difference = quantity - item.quantity;
          item.quantity = quantity;
          state.totalQuantity += difference;
          state.totalPrice += difference * item.price;
        }
      }

      state.items = [...state.items];
    },

    applyDiscount: (state) => {
      if (state.discount === 0) {
        state.discount = 5;
        state.totalPrice = state.totalPrice * 0.95;
        saveCartToStorage(state);
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      state.discount = 0;

      localStorage.removeItem("cart");
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  applyDiscount,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
