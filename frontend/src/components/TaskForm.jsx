// =======================
// src/components/TaskForm.jsx
// =======================

import { useState } from "react";

function TaskForm({ addTask }) {

  const [title, setTitle] =
    useState("");

  const submitHandler = (e) => {

    e.preventDefault();

    addTask(title);

    setTitle("");

  };

  return (

    <form
      onSubmit={submitHandler}
      className="flex gap-3 mt-5"
    >

      <input
        type="text"
        placeholder="Enter Task"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="border p-3 rounded-lg w-full"
      />

      <button
        className="bg-blue-600 text-white px-5 rounded-lg"
      >
        Add
      </button>

    </form>

  );
}

export default TaskForm;