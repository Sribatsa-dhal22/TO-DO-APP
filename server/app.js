const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();
app.use(express.json());
app.use(cors());


mongoose
  .connect("mongodb://localhost:27017/todoapp", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(" MongoDB not Connection", err));


const TodoSchema = new mongoose.Schema({
  task: String,
});


const Todo = mongoose.model("Todo", TodoSchema);


app.post("/todos", async (req, res) => {
  const todo = new Todo(req.body); 
  await todo.save(); 
  res.json(todo); 
});


app.get("/todos", async (req, res) => {
  const todos = await Todo.find(); 
  res.json(todos);
});


app.delete("/todos/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo Deleted" });
});


app.listen(8000, () => {
  console.log("Server running start ");
});
