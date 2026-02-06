import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice(
    {
        name:'auth',
        initialState:{
            user: JSON.parse(localStorage.getItem("user")) || null,
        },
        reducers:{
            addUsers:(state, action)=>{
                state.user = action.payload;
            },
            removeUsers:(state)=>{
                state.user = null;
                localStorage.removeItem("/")
            }
        }
    }
)

export const  {addUsers, removeUsers} = authSlice.actions
export default authSlice.reducer