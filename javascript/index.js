const store = require('./app/store');
const { fetchProducts } = require('./features/products/ProductsSlice');
const pizzaActions = require('./features/pizza/pizzaSlice').pizzaActions
const burgerActions=require("./features/burger/burgerSlice").burgerActions;

console.log('Initital State : ',store.getState());
const unsubscribe =  store.subscribe(()=>{
    // console.log('Update state : ',store.getState());
})

// store.dispatch(pizzaActions.pizza_order())
// store.dispatch(burgerActions.burger_order())

store.dispatch(fetchProducts())

unsubscribe();