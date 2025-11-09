const express = require('express');
const mongoose = require('mongoose'); 
const cors = require('cors');
const TodoModel = require('./Models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/todolist')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));



app.get('/get', async (req, res) => {
    try {
        const todos = await TodoModel.find();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/add', async (req, res) => {
    try {
        const { task } = req.body;
        const newTodo = await TodoModel.create({ task });
        res.json(newTodo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// Toggle completed
app.put('/toggle/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const todo = await TodoModel.findById(id);
    if (!todo) return res.status(404).send("Todo not found");

    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.delete('/delete/:id', async (req, res) => {
    try {
        await TodoModel.findByIdAndDelete(req.params.id);
        res.json({ message: "Todo deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3001, () => {
    console.log("Server is running on port 3001");
});
