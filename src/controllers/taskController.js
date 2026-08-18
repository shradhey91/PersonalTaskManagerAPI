const taskService = require("../services/taskService");

async function createTask(req, res) {
  try {
    const task = await taskService.createTask(req.user.id, req.body);

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
}

async function getTasks(req, res) {
  try {
    const tasks = await taskService.getTasks(req.user.id,req.query);

    res.status(200).json({
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

async function getTaskById(req, res) {
  try {
    const task = await taskService.getTaskById(req.params.id, req.user.id);

    res.status(200).json({
      task,
    });
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
}

async function updateTask(req, res) {
  try {
    const task = await taskService.updateTask(
      req.params.id,
      req.user.id,
      req.body,
    );

    res.status(200).json({
      message: "Task updated Successfully",
      task,
    });
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
}

async function deleteTask(req, res) {
  try {
    await taskService.deleteTask(req.params.id, req.user.id);

    res.status(200).json({
      message: "Task deleted Successfully",
    });
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getTaskById,
};
