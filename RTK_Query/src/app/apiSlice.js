
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const apiSlice = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
    endpoints: function (builder) {
        return {
            getAllTodos: builder.query({
                query: () => {
                    return "/todos"
                },
                transformResponse: function (data) {
                    return data?.todos
                }
            }),

            getTodo: builder.query({
                query: (id) => {
                    return `/todos/${id}`
                }
            })

        }
    }

})

/**
 * 5 types of different hooks
 * 
 * useQuery -> ek aisa hook deta hia, jisko jab tum call karoge, tumhe {data, isLoading , error} mil jaega.
 * 
 * use*YourfunctionName*Query
 * e.g, usegetAllTodosQuery
 * 
 * useLazyQuery -> you can control when api call happen
 */


export const { useGetAllTodosQuery, useLazyGetTodoQuery } = apiSlice;
export default apiSlice;