import { useState } from "react";
import "./App.css";
import { useGetAllTodosQuery, useLazyGetTodoQuery } from "./app/apiSlice";

function App() {
  const { data, isLoading, error } = useGetAllTodosQuery();

  const [id, setId] = useState(1);

  // console.log({data})
  // console.log({isLoading})
  // console.log({error})

  const [trigger, data2] = useLazyGetTodoQuery();

  console.log({ data2 });
  const handleGetStatus = (id) => {
    trigger(id);
  };

  return (
    <>
      <input
        placeholder="enter id"
        value={id}
        onChange={(e) => setId(e.value)}
      />
      <button onClick={handleGetStatus(id)}> api call</button>
    </>
  );
}

export default App;
