import React from "react";
import "./TodoList.css";

const TodoList = ({ todos, handleDelete, handleEdit }) => {
  return (
    <div>
      <h3>List are below given</h3>

      {todos.length > 0 ? (
        <ul>
          {todos.map((to, id) => (
            <li key={id}>
              {to}
              <button onClick={() => handleEdit(id)}>Edit</button>
              <button onClick={() => handleDelete(id)}>Delete</button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No tasks available. Please add some tasks.</p>
      )}
    </div>
  );
};

export default TodoList;
