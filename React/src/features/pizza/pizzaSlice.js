import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    pizzaBase: 1000
}

const pizzaSlice = createSlice({
    name:'pizza',
    initialState,
    reducers:{
        pizza_order:(state,action)=>{
            state.pizzaBase--;
        }
    }
})

export default pizzaSlice.reducer // default export

const {pizza_order} = pizzaSlice.actions // named export