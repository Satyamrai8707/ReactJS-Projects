import React from "react";
import "./TodoForm.css";

const TodoForm = ({ handleSubmit, editIndex, setInputValue, inputValue }) => {
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="enter the tasks"
        />
        <button>{editIndex !== null ? "Update Task" : "Add Task"}</button>
      </form>
    </div>
  );
};

export default TodoForm;
