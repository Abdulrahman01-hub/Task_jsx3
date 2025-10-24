function TodoTable({ todos, removeTodo }) {
    return (
        <div className="todo-table">
            <h3>Task List</h3>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Task</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {todos.length > 0 ? (
                        todos.map((todo, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{todo}</td>
                                <td>
                                    <button onClick={() => removeTodo(index)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="3" className="no-task">
                                No tasks yet
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default TodoTable;