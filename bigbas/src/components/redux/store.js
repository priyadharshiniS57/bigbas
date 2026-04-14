
import { configureStore } from "@reduxjs/toolkit";
import fruitSlice from "./slice"; 

let store = configureStore({
  reducer: {
    data: fruitSlice
  }
});

export default store;