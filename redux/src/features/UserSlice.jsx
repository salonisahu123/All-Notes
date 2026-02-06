import { createSlice } from "@reduxjs/toolkit";
const userSlice = createSlice({
    name: "user",
    initialState:{
        user: null,
    },
    reducers:{
        adduser: (state,actions)=>{
            state.user = actions.payload 
        }
    }
})

export  const {adduser} = userSlice.actions
export default userSlice.reducer