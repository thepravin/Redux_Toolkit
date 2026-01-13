import apiSlice from "./apiSlice";

const deleteSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => {
        return {
            deleteTodo: builder.mutation({
                queryFn: (id) => ({
                    method: "DELETE",
                    url: `todos/${id}`,
                })
            })
        }
    }
})


export const { useDeleteTodoQuery } = deleteSlice

