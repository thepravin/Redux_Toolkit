import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export type TodoItem = {
    id  : number,
    title : string,
    completed : boolean,
}

export const todoApi = createApi({
    reducerPath: 'todoApi',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:7757'}),
    tagTypes:['Todos'],
    endpoints: (builder) =>({
        getTodos: builder.query<TodoItem[],void>({
            query:()=>'/todos',
            providesTags:['Todos'] // <--- "Subscribe" to this tag
        }),

        addTodo: builder.mutation({
            query:(body)=>({
                url: '/todos',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Todos'], // <--- "Invalidate" tag to auto-refetch
        }),
    })

})

export const {
    useGetTodosQuery,
    useAddTodoMutation,
} = todoApi