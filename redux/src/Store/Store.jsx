import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from "../features/CounterSlice"
import userReducer from '../features/UserSlice'


export const store = configureStore({
    reducer: {
    count: CounterReducer,
    user : userReducer,
  },
});


 
