
import {createApi} from'@reduxjs/toolkit/query/react'

const apiSlice = createApi({
    endpoints:function(builder){
        return{
            getAllTodos:builder.query({
                queryFn:()=>{
                    return{data:"Data from slice"}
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