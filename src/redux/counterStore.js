import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./counterSlice.js";


//define logic to create a redux store
const counterStore = configureStore({
        reducer:{
            counterReducer : counterSlice
        }
})

export default counterStore;