import { motion } from "framer-motion";
import { useState } from "react";
import "./TodoForm.css";

function TodoForm({ addTodo }) {
    const [task, setTask] = useState("");

    const formSubmit = (e) => {
        e.preventDefault();
        if (task.trim() === "") return;
        addTodo(task);
        setTask("");
    };

    return (
        <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="todo-form"
        >
            <h2>Add New Task</h2>
            <form onSubmit={formSubmit}>
                <label>Task</label>
                <input
                    type="text"
                    name="task"
                    placeholder="Enter task..."
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />
                <button type="submit">Add Task</button>
            </form>
        </motion.div>
    );
}
export default TodoForm;