import React, { useState } from "react";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";

const App = () => {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
   e.preventDefault()
   if(editIndex !== null){
    let updatedTodos = [...todos]
    updatedTodos[editIndex] = inputValue
    setTodos(updatedTodos)
    setEditIndex(null)
   }
   else{
    setTodos([...todos,inputValue])
    setInputValue("")
   }
   setInputValue("")
  };

  const handleEdit = (index) => {
    setInputValue(todos[index])
    setEditIndex(index)
  };

  const handleDelete = (index) => {
    const updatedTodos = todos.filter((_,id) => id !== index)
    setTodos(updatedTodos)
  };

  return (
    <>
      <TodoForm
        handleSubmit={handleSubmit}
        editIndex={editIndex}
        setInputValue={setInputValue}
        inputValue={inputValue}
      />

      <TodoList
        todos={todos}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    </>
  );
};

export default App;
