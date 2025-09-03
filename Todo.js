import mongoose from "mongoose";
import { title } from "process";
const TodoSchema = new mongoose.Schema({
    title:String,
    desc : String,
    isDone:Boolean
});

export const Todo = mongoose.model('Todo',TodoSchema);