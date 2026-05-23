import Task from "../models/Task.js";

// GET TASKS
export const getTasks = async (req, res) => {
  try {

    const tasks = await Task.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    res.json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ADD TASK
export const addTask = async (req, res) => {
  try {

    const { title, status, priority, dueDate } = req.body;

    const task = new Task({
      title,
      status,
      priority,
      dueDate,
      userId: req.userId,
    });

    const savedTask = await task.save();

    res.status(201).json(savedTask);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE TASK
export const updateTask = async (req, res) => {
  try {

    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.userId,
      },
      req.body,
      {
        new: true,
      }
    );

    res.json(updatedTask);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE TASK
export const deleteTask = async (req, res) => {
  try {

    await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    res.json({
      message: "Task Deleted",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};