import React, { useState } from 'react';
import axios from 'axios';

function Create({ addTodo }) {
  const [task, setTask] = useState('');

  const handleAdd = () => {
    if (!task.trim()) return alert("Please enter a task");

    // Save to backend
    axios.post('http://localhost:3001/add', { task })
      .then(res => {
        // Add only the task + completed to frontend state
        addTodo({ task: res.data.task, completed: false, _id: res.data._id });
        setTask('');
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="create_form">
      <input 
        type="text" 
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button type="button" onClick={handleAdd}>Add</button>
    </div>
  );
}

export default Create;
