
import './App.css'
import { useGetAllTodosQuery } from './app/apiSlice'

function App() {  

  const {data, isLoading, error} = useGetAllTodosQuery();

  console.log({data})
  console.log({isLoading})
  console.log({error})

  return (
    <>
     <h1>Hi</h1>
    </>
  )
}

export default App
