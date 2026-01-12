import{createSlice} from '@reduxjs/toolkit'
import{pizza_order} from '../pizza/pizzaSlice.js'


const initialState={
    burgerBuns:200
}
const burgerSlice=createSlice({
    name:'burger',
    initialState,
    reducers:{
        burger_order:(state)=>{
            state.burgerBuns--;
        }
    },
    extraReducers:(builder)=>{ // allows your slice to respond to action types defined outside of that specific slice.
        // .addCase(action,fun)
        builder.addCase(pizza_order, (state)=>{
            state.burgerBuns--;
        }) // when call pizza_order it also reduce the burgerbuns count.
    }

})

export default burgerSlice.reducer

const {burger_order} = burgerSlice.actions