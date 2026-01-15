import { configureStore } from "@reduxjs/toolkit";
import { pokemonApi } from "./pokeApiSlice";
import { setupListeners } from "@reduxjs/toolkit/query";
import { todoApi } from "./todoApiSlice";



export const store = configureStore({
    reducer:{

        [pokemonApi.reducerPath] : pokemonApi.reducer,
        [todoApi.reducerPath] : todoApi.reducer,
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware()
        .concat(pokemonApi.middleware)
        .concat(todoApi.middleware)
})



setupListeners(store.dispatch)