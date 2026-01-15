import { useState } from "react";
import { useAddTodoMutation, useDeleteTodoMutation, useGetTodosQuery, type TodoItem } from "../redux/todoApiSlice";
import { useDebounce } from "../Hooks/useDebounce";

const TodoList = () => {
  const [todo, setTodo] = useState<string | "">("");

  const { data, error, isLoading: todoListIsLoading } = useGetTodosQuery();
  const [addTodo, { isLoading: addTodoIsLoading }] = useAddTodoMutation();
  const [deleteTodo, { isLoading: deleteTodoIsLoading }] = useDeleteTodoMutation();

//   console.log({ data })

  const debouncedInput = useDebounce(todo, 1000);

  const handleAddTodo = async () => {
    try {
      await addTodo({
        id: data ? `${data[data?.length - 1]?.id + 1}` : `${Math.random()}`,
        title: debouncedInput,
        completed: false
      }).unwrap()
      setTodo('');
    } catch (error) {
      console.error("Failed to save the todo: ", error);
    }
  }

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id).unwrap();
    } catch (error) {
      console.error("Failed to delete the todo: ", error);
    }
  }

  return (
    <div style={{ margin: "2rem" }}>
      <input
        placeholder="Enter todos"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button style={{ marginLeft: "1rem" }} onClick={() => handleAddTodo()} >Add</button>

      {todoListIsLoading ? (
        <h1>Todo Loading....</h1>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "1rem",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#e7dbdb", textAlign: "left" }}>
              <th style={cellStyle}>Task</th>
              <th style={cellStyle}>Status</th>
              <th style={cellStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data &&
              data.map((todo: TodoItem, index: number) => {
                return (
                  <tr key={index}>
                    <td style={cellStyle}>{todo.title}</td>
                    <td style={cellStyle}>
                      {todo.completed ? "Completed" : "working"}
                    </td>
                    <td style={cellStyle}>
                      <button
                        onClick={() => handleDeleteTodo(todo.id)}
                        disabled={deleteTodoIsLoading}
                        style={{
                          backgroundColor: "#ff4d4d",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          cursor: deleteTodoIsLoading ? "not-allowed" : "pointer",
                        }}
                      >
                        {deleteTodoIsLoading ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TodoList;

const cellStyle = {
  padding: "12px",
  border: "1px solid #ddd",
};
