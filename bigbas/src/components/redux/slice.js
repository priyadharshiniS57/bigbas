import { createSlice } from '@reduxjs/toolkit';
import fruitdata from '../Datas.json'; 

let initialState = {
  fruits: fruitdata
};

let fruitSlice = createSlice({
  name: "fruitcollection",
  initialState,
  reducers: {
    addItem: (state, action) => {
      let index = action.payload;
      state.fruits[index].count = 1;
      state.fruits[index].isadded = true;   
    },
    increment: (state, action) => {
      let index = action.payload;
      state.fruits[index].count += 1;
      state.fruits[index].isadded = true;   
    },
    decrement: (state, action) => {
      let index = action.payload;
      if (state.fruits[index].count > 1) {
        state.fruits[index].count -= 1;
      } else {
        state.fruits[index].count = 0;
        state.fruits[index].isadded = false; 
      }
    },
    selectheart:(state,action)=>{
      let index = action.payload;
      state.fruits[index].isselected = !state.fruits[index].isselected;
    }
  }
});

export let { addItem, increment, decrement, selectheart } = fruitSlice.actions;
export default fruitSlice.reducer;
