import apiSlice from "./apiSlice";

const deleteSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => {
        return {
            deleteTodo: builder.mutation({
                queryFn: (id) => ({
                    method: "DELETE",
                    url: `todos/${id}`,
                }),
                onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
                    const patchResult = dispatch(
                        apiSlice.util.updateQueryData("getAllTodos", undefined, (todos) => {
                            return todos.filter((todo) => todo.id !== arg)
                        })
                    )
                    try {
                        await queryFulfilled
                    } catch {
                        patchResult.undo()
                    }
                }
            })
        }
    }
})


export const { useDeleteTodoQuery } = deleteSlice
