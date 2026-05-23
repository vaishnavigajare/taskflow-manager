// =======================
// src/pages/Dashboard.jsx
// =======================

import { useEffect, useState } from "react";

import API from "../services/api";

import Navbar from "../components/Navbar";

function Dashboard() {

  // =======================
  // STATES
  // =======================

  const [tasks, setTasks] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const [status, setStatus] =
    useState("Pending");

  const [priority, setPriority] =
    useState("Medium");

  const [dueDate, setDueDate] =
    useState("");

  const [editId, setEditId] =
    useState(null);

  // =======================
  // GET TASKS
  // =======================

  const getTasks = async () => {

    try {

      const res =
        await API.get("/tasks");

      setTasks(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // =======================
  // ADD / UPDATE TASK
  // =======================

  const handleSubmit = async () => {

    try {

      // VALIDATION

      if (!title.trim()) {

        alert("Please Enter Task");

        return;
      }

      const taskData = {
        title,
        status,
        priority,
        dueDate,
      };

      // UPDATE TASK

      if (editId) {

        await API.put(
          `/tasks/${editId}`,
          taskData
        );

        alert("Task Updated");
      }

      // ADD TASK

      else {

        await API.post(
          "/tasks",
          taskData
        );

        alert("Task Added");
      }

      // REFRESH TASKS

      await getTasks();

      // RESET FORM

      setTitle("");

      setStatus("Pending");

      setPriority("Medium");

      setDueDate("");

      setEditId(null);

    } catch (error) {

      console.log(error);

      alert("Something Went Wrong");
    }
  };

  // =======================
  // DELETE TASK
  // =======================

  const deleteTask = async (id) => {

    try {

      await API.delete(
        `/tasks/${id}`
      );

      await getTasks();

      alert("Task Deleted");

    } catch (error) {

      console.log(error);

    }
  };

  // =======================
  // EDIT TASK
  // =======================

  const handleEdit = (task) => {

    setEditId(task._id);

    setTitle(task.title);

    setStatus(task.status);

    setPriority(task.priority);

    if (task.dueDate) {

      setDueDate(
        task.dueDate.substring(0, 10)
      );
    }
  };

  // =======================
  // LOAD TASKS
  // =======================

  useEffect(() => {

    getTasks();

  }, []);

  // =======================
  // UI
  // =======================

  return (

    <div className="min-h-screen bg-gray-100 p-5">

      <Navbar />

      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow mt-5">

        <h1 className="text-3xl font-bold text-center mb-6">

          Task Manager

        </h1>

        {/* FORM */}

        <div className="grid md:grid-cols-2 gap-4">

          {/* TASK TITLE */}

          <input
            type="text"
            placeholder="Enter Task"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="border p-3 rounded outline-none"
          />

          {/* STATUS */}

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="border p-3 rounded outline-none"
          >

            <option>
              Pending
            </option>

            <option>
              In Progress
            </option>

            <option>
              Completed
            </option>

          </select>

          {/* PRIORITY */}

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
            className="border p-3 rounded outline-none"
          >

            <option>
              Low
            </option>

            <option>
              Medium
            </option>

            <option>
              High
            </option>

          </select>

          {/* DUE DATE */}

          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(e.target.value)
            }
            className="border p-3 rounded outline-none"
          />

        </div>

        {/* BUTTON */}

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white w-full py-3 rounded mt-5 hover:bg-blue-700"
        >

          {editId
            ? "Update Task"
            : "Add Task"}

        </button>

        {/* TASK LIST */}

        <div className="space-y-4 mt-8">

          {tasks.length > 0 ? (

            tasks.map((task) => (

              <div
                key={task._id}
                className="bg-gray-100 p-5 rounded shadow"
              >

                <h2 className="text-xl font-bold">

                  {task.title}

                </h2>

                <p className="mt-2">

                  <span className="font-semibold">

                    Status:

                  </span>

                  {" "}

                  {task.status}

                </p>

                <p>

                  <span className="font-semibold">

                    Priority:

                  </span>

                  {" "}

                  {task.priority}

                </p>

                <p>

                  <span className="font-semibold">

                    Due Date:

                  </span>

                  {" "}

                  {task.dueDate
                    ? new Date(
                        task.dueDate
                      ).toLocaleDateString()
                    : "No Date"}

                </p>

                {/* ACTION BUTTONS */}

                <div className="flex gap-3 mt-4">

                  <button
                    onClick={() =>
                      handleEdit(task)
                    }
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                  >

                    Edit

                  </button>

                  <button
                    onClick={() =>
                      deleteTask(task._id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >

                    Delete

                  </button>

                </div>

              </div>

            ))

          ) : (

            <div className="text-center text-gray-500">

              No Tasks Found

            </div>

          )}

        </div>

      </div>

    </div>

  );
}

export default Dashboard;