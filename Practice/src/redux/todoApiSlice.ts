import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export type TodoItem = {
  id: number;
  title: string;
  completed: boolean;
};

export const todoApi = createApi({
  reducerPath: "todoApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:7757" }),
  tagTypes: ["Todos"],
  endpoints: (builder) => ({
    getTodos: builder.query<TodoItem[], void>({
      query: () => "/todos",
      providesTags: ["Todos"], // <--- "Subscribe" to this tag
    }),

    addTodo: builder.mutation({
      query: (body) => ({
        url: "/todos",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Todos"], // <--- "Invalidate" tag to auto-refetch

      async onQueryStarted(newTodo, { dispatch, queryFulfilled }) {
        // imediately update the cache
        const patchResult = dispatch(
          todoApi.util.updateQueryData("getTodos", undefined, (draft) => {
            // draft is the current cached data
            draft.push(newTodo as TodoItem);
          })
        );

        try {
          // wait for the api respond
          await queryFulfilled;
        } catch (error) {
          // if api fails, rollback the update
          patchResult.undo();
        }
      },
    }),

    deleteTodo: builder.mutation<void, number>({ // <ReturnType, ArgType>
      query: (id) => ({
        url: `/todos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Todos"],

      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        //  Immediately remove from cache
        const patchResult = dispatch(
          todoApi.util.updateQueryData("getTodos", undefined, (draft) => {
            // Find and remove the todo with this id
            const index = draft.findIndex((todo) => todo.id === id);
            if (index !== -1) {
              draft.splice(index, 1);
            }
          })
        );

        try {
          //  Wait for API
          await queryFulfilled;
        } catch {
          //  Rollback if failed
          patchResult.undo();
        }
      },
    }),
  }),
});

/**
 * onQueryStarted: async (arg, { dispatch, queryFulfilled, getState }) => {
  arg = the argument passed to the mutation (your todo data)
  dispatch = Redux dispatch function
  queryFulfilled = Promise that resolves when API call completes
  getState = Get current Redux state
}
 */

export const { useGetTodosQuery, useAddTodoMutation, useDeleteTodoMutation } = todoApi;
