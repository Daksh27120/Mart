import { createSlice } from "@reduxjs/toolkit";

const initial = [];
const orderslice = createSlice({
  name: "Order",
  initialState: initial,
  reducers: {
    addOrder: (state, action) => {
      // Prevent duplicates
      if (!state.find(order => order.id === action.payload.id)) {
        state.push(action.payload);
      }
    },
    deleteorder: (state, action) => {
      const id = action.payload;
      return state.filter(order => order.id !== id);
    },
    clearorder: () => [],
    updatequantity: (state, action) => {
      const id = action.payload.id;
      const index = state.findIndex(product => product.id === id);
      if (index !== -1) {
        state[index].quantity++;
      }
    },
    Decreasequantity: (state, action) => {
     const id = action.payload.id;
  const index = state.findIndex(product => product.id === id);

  if (index !== -1) {
    if (state[index].quantity > 1) {
      state[index].quantity--;
    } else {
      // Quantity is 1 and needs to be removed from the state
      state.splice(index, 1);
    }
    }
  }
}});

export default orderslice.reducer;
export const {
  addOrder,
  deleteorder,
  clearorder,
  updatequantity,
  Decreasequantity
} = orderslice.actions;
