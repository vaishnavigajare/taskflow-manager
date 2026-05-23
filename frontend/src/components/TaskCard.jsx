// =======================
// src/components/TaskCard.jsx
// =======================

function TaskCard({

  task,
  deleteTask,

}) {

  return (

    <div className="bg-white shadow-md p-4 rounded-lg flex justify-between items-center">

      <h2 className="font-semibold">
        {task.title}
      </h2>

      <button
        onClick={() =>
          deleteTask(task._id)
        }
        className="bg-red-500 text-white px-3 py-1 rounded-lg"
      >
        Delete
      </button>

    </div>

  );
}

export default TaskCard;