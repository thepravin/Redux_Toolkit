const { pizzaActions } = require('../pizza/pizzaSlice');

const createSlice=require('@reduxjs/toolkit').createSlice;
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
        builder.addCase(pizzaActions.pizza_order, (state)=>{
            state.burgerBuns--;
        }) // when call pizza_order it also reduce the burgerbuns count.
    }

})
module.exports=burgerSlice.reducer;
module.exports.burgerActions=burgerSlice.actions;