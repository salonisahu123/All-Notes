import { configureStore } from "@reduxjs/toolkit";
import authReduce from '../feature/AuthSlice'

export const store = configureStore({
    reducer:{
       auth:authReduce,

    },
})