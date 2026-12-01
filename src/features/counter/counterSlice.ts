//first step

import { createSlice } from "@reduxjs/toolkit";

//defining state
interface CounterState{
    value:number;
}

//defining initial state
const initialState: CounterState = {
    value: 0,
}

//create slice
const counterSlice = createSlice({
    name: "counter", //unique name of the slice
    initialState,   //starting state
    reducers: {     // functions that modify the state
        increment: (state)=>{
            state.value += 1;
        },

        decrement: (state)=>{
            state.value -= 1;
        },

        reset: (state)=>{
            state.value = 0;
        },
    }
});

//export actions
export const {increment, decrement, reset}= counterSlice.actions;

//export reducers
export  default  counterSlice.reducer