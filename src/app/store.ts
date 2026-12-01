import { configureStore } from "@reduxjs/toolkit";
import counterReducer  from "../features/counter/counterSlice"

//step 2
 export const store = configureStore({
    reducer: {
        counter: counterReducer,
    }
 });

export type RootState = ReturnType<typeof store.getState>;
//represent the complete state structure of the redux store  

export type AppDispatch  = typeof store.dispatch