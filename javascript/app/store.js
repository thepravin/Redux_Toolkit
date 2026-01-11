const configureStore = require('@reduxjs/toolkit').configureStore
const pizzaReducer = require('../features/pizza/pizzaSlice')
const burgerReducer= require('../features/burger/burgerSlice')
const reduxLogger = require('redux-logger')
const logger = reduxLogger.logger

const store = configureStore({
    reducer:{
        pizza:pizzaReducer,
        burger:burgerReducer,
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware()
                                       .concat(logger)
    
    // configer store also provide some middleware so, here we append that and then add newone
})

module.exports=store;