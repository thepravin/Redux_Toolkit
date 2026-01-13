/**
 * RTK Query: createApi
 * - Core function to define an API service
 * - Creates hooks automatically for each endpoint
 * - Manages caching, invalidation, and request lifecycle
 */
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const apiSlice = createApi({

    /**
     * RTK Query: keepUnusedDataFor
     * - Duration (in seconds) that data is kept in the cache after the last subscriber is removed
     * - Default is 60 seconds
     */
    keepUnusedDataFor: 60,

    /**
     * RTK Query: refetchOnReconnect
     * - Automatically refetches all active queries when the network connection is restored
     */
    refetchOnReconnect: true,

    /**
     * RTK Query: refetchOnFocus
     * - Automatically refetches all active queries when the browser window regains focus
     */
    refetchOnFocus: true,

    /**
     * RTK Query: refetchOnMountOrArgChange
     * - Forces a refetch when a component mounts or query arguments change
     * - If true, always refetches; if a number, refetches if data is older than that many seconds
     */
    refetchOnMountOrArgChange: true,

    /**
     * RTK Query: fetchBaseQuery
     * - Lightweight wrapper around fetch()
     * - Handles baseUrl, headers, and request configuration
     * - Returns a function that RTK Query uses for all requests
     */
    baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),

    /**
     * RTK Query: prepareHeaders
     * - Function to customize request headers before they are sent
     * - Can access the Redux state using getState() to retrieve authentication tokens
     */
    prepareHeaders: (headers, { getState }) => {
        const token = getState().auth.token
        if (token) {
            headers.set('authorization', `Bearer ${token}`)
        }
        return headers
    },


    /**
     * RTK Query: tagTypes
     * - Defines cache tag categories for the API
     * - Used with providesTags & invalidatesTags for cache management
     * - When a mutation invalidates a tag, all queries providing that tag refetch automatically
     */
    tagTypes: ["Todos", "GetAllTodosTag"],

    endpoints: function (builder) {
        return {
            /**
             * RTK Query: builder.query
             * - Defines a GET request endpoint (for fetching data)
             * - Generates useGetAllTodosQuery hook automatically
             * - Cached by default, auto-refetches on mount
             */
            getAllTodos: builder.query({
                /**
                 * query: Defines the URL path for this endpoint
                 * - Can be a string or function returning string/object
                 * - Appended to baseUrl
                 */
                query: () => {
                    return "/todos"
                },

                /**
                 * RTK Query: transformResponse
                 * - Transforms the API response before caching
                 * - Useful for extracting nested data or normalizing response
                 * - Here: extracts 'todos' array from { todos: [...] }
                 */
                transformResponse: function (data) {
                    return data?.todos
                },

                /**
                 * RTK Query: providesTags
                 * - Declares which cache tags this query provides
                 * - When these tags are invalidated, this query refetches
                 * - Can be array or function(result, error, arg)
                 */
                providesTags: ["GetAllTodosTag"],
            }),

            getTodo: builder.query({
                query: (id) => {
                    return `/todos/${id}`
                },

                /**
                 * RTK Query: providesTags (with function)
                 * - Function form allows dynamic tags based on result
                 * - Creates tags for individual items: { type: "Todos", id: 1 }
                 * - Enables granular cache invalidation per item
                 */
                providesTags: function (result) {
                    return [
                        "Todos",
                        ...result?.map((todo) => ({ type: "Todos", id: todo?.id }))
                    ]
                }
            }),

            /**
             * RTK Query: builder.mutation
             * - Defines endpoints for data modifications (POST/PUT/DELETE)
             * - Generates useAddTodoMutation hook automatically
             * - Does NOT auto-run, must be triggered manually
             */
            addTodo: builder.mutation({
                /**
                 * query: For mutations, returns object with:
                 * - url: endpoint path
                 * - method: HTTP method (POST, PUT, DELETE, PATCH)
                 * - body: request payload
                 * - headers: optional custom headers
                 */
                query: (newTodo) => ({
                    url: '/todos/add',
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: newTodo
                }),

                /**
                 * RTK Query: invalidatesTags
                 * - Declares which cache tags to invalidate after mutation succeeds
                 * - All queries providing these tags will automatically refetch
                 * - Eliminates need for manual refetch() calls!
                 */
                invalidatesTags: ["GetAllTodosTag"]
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


export const { useGetAllTodosQuery, useLazyGetTodoQuery, useAddTodoMutation } = apiSlice;
export default apiSlice;