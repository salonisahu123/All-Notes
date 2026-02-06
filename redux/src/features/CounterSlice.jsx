import { createSlice } from "@reduxjs/toolkit";

export const CounterSlice = createSlice({
    
    name:"count",
    initialState:{
        value:20,
    },
    reducers:{
        increment:(state)=>{
            state.value += 1 
        },
       decrement:(state)=>{
        state.value -=1
       },
       addValue: (state, actions)=>{
        state.value += Number(actions.payload )
       }
    },
})

export  const {increment, decrement, addValue} = CounterSlice.actions
export default CounterSlice.reducer