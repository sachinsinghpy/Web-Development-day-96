import mongoose from "mongoose";
import { Todo } from "./Modules/Todo.js";
import express from "express"
const app = express()
const port = 3000


let conn = await mongoose.connect("mongodb://127.0.0.1:27017/todo")

app.get('/', (req, res) => {
    const todo = new Todo({title:"Hey first todo", desc :"Descripton of this todo", isDone:false})
    todo.save()

  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
