import React, { useState, useEffect } from "react";
import axios from "axios";
import Create from "./Create";
import { BsCircleFill, BsFillTrashFill } from "react-icons/bs";
import "./App.css"; 

function Home() {
  const [todos, setTodos] = useState([]);

  // Fetch todos from backend
  useEffect(() => {
    axios.get("http://localhost:3001/get")
      .then(res => {
        // Initialize completed: false for strike-through
        const todosWithStatus = res.data.map(todo => ({
          task: todo.task,
          completed: false,
          _id: todo._id
        }));
        setTodos(todosWithStatus);
      })
      .catch(err => console.log(err));
  }, []);

  // Add a new todo
  const addTodo = (newTodo) => {
    setTodos(prev => [...prev, newTodo]);
  };

  // Toggle strike-through
  const toggleComplete = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo._id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete todo
  const deleteTodo = (id) => {
    axios.delete(`http://localhost:3001/delete/${id}`)
      .then(() => {
        setTodos(prev => prev.filter(todo => todo._id !== id));
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="home">
      <h2>Todo List</h2>
      <Create addTodo={addTodo} />

      {todos.length === 0 ? (
        <h3>No Record</h3>
      ) : (
        todos.map((todo) => (
          <div className="task" key={todo._id}>
            <div
              className="checkbox"
              onClick={() => toggleComplete(todo._id)}
            >
              <BsCircleFill className="icon" />
              <p style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
                {todo.task} {/* Only display the text */}
              </p>
            </div>
            <div>
              <span onClick={() => deleteTodo(todo._id)}>
                <BsFillTrashFill className="icon" />
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
