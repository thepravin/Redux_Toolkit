import { useState } from "react";
import "./App.css";
import { useGetAllTodosQuery, useLazyGetTodoQuery, useAddTodoMutation } from "./app/apiSlice";

function App() {
  /**
   * RTK Query: useGetAllTodosQuery
   * - Auto-fetches data when component mounts
   * - Returns: { data, isLoading, error, refetch, isFetching, isSuccess, isError }
   * - `refetch`: Function to manually re-fetch data
   * - Caches data automatically, prevents duplicate requests
   */
  const { data, isLoading, error, refetch } = useGetAllTodosQuery();

  const [id, setId] = useState(1);
  const [todoText, setTodoText] = useState("");

  /**
   * RTK Query: useLazyGetTodoQuery (Lazy Query)
   * - Does NOT auto-fetch on mount
   * - Returns: [trigger, result]
   * - `trigger`: Function to manually initiate the API call
   * - Useful when you want to control WHEN the API call happens (e.g., on button click)
   */
  const [trigger, data2] = useLazyGetTodoQuery();

  /**
   * RTK Query: useAddTodoMutation
   * - Used for POST/PUT/DELETE requests (data modifications)
   * - Returns: [mutationTrigger, mutationResult]
   * - `addTodo`: Function to trigger the mutation
   * - `isLoading`: Boolean indicating if mutation is in progress
   * - Unlike queries, mutations don't run automatically
   */
  const [addTodo, { isLoading: isAdding }] = useAddTodoMutation();

  console.log({ data2 });

  const handleGetStatus = (id) => {
    trigger(id);
  };

  const handleAddTodo = async () => {
    if (!todoText.trim()) return;

    try {
      /**
       * RTK Query: .unwrap()
       * - Extracts the actual payload from the mutation result
       * - Allows using async/await with try/catch for error handling
       * - Throws an error if the mutation fails, so you can catch it
       */
      await addTodo({
        todo: todoText,
        completed: false,
        userId: 1
      }).unwrap();

      setTodoText("");

      /**
       * RTK Query: refetch()
       * - Manually triggers a re-fetch of the query data
       * - Useful after mutations to get fresh data from server
       * - Alternative: Use RTK Query's cache invalidation with tags
       */
      refetch(); // Refetch todos after adding
    } catch (err) {
      console.error("Failed to add todo:", err);
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading todos</p>;

  return (
    <>
      {/* Add Todo Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Enter new todo"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
        />
        <button onClick={handleAddTodo} disabled={isAdding}>
          {isAdding ? "Adding..." : "Add Todo"}
        </button>
      </div>

      {/* Get Todo by ID Section */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Enter id"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <button onClick={() => handleGetStatus(id)}>Get Todo</button>
      </div>

      {/* Refetch Button */}
      <button onClick={refetch} style={{ marginBottom: "20px" }}>
        Refetch Todos
      </button>

      {/* Todos List */}
      <ul>
        {data?.map((todo) => (
          <li key={todo.id}>
            {todo.todo} - {todo.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
