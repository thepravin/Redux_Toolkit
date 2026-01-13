
import {createApi} from'@reduxjs/toolkit/query/react'

const apiSlice = createApi({
    baseQuery: async(url)=>{
        const response = await axios.get(url);
        const todos = response?.data?.todos;
        return {data: todos}
    },
    endpoints: function(builder){
        return{
            getAllTodos:builder.query({
                query:()=>{
                    return "https://dummyjson.com/todos"
                }
            }),

            getTodo: builder.query({
                query:(id)=>{
                    return `https://dummyjson.com/todos/${id}`
                }
            })

        }
    }
})

/**
 * 5 types of different hooks
 * useQuery -> ek aisa hook deta hia, jisko jab tum call karoge, tumhe {data, isLoading , error} mil jaega.
 * 
 * use*YourfunctionName*Query
 * e.g, usegetAllTodosQuery
 */


export const {useGetAllTodosQuery} = apiSlice;
export default apiSlice;