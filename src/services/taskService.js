const { Task } = require("../models");

async function createTask(userId, taskData) {
  const task = await Task.create({
    ...taskData,
    userId,
  });

  return task;
}

async function getTasks(userId, query) {
  const where = { userId };
  if (query.status) where.status = query.status;

  if (query.priority) where.priority = query.priority;

  const sortableFields = ["dueDate", "createdAt", "priority", "status"];

  let sortField = "createdAt";

  if (sortableFields.includes(query.sortBy)) {
    sortField = query.sortBy;
  }

  let sortOrder = "DESC";

  if (query.order === "asc" || query.order === "ASC") {
    sortOrder = "ASC";
  }

  return Task.findAll({ where, order: [[sortField, sortOrder]] });
}

async function getTaskById(taskId, userId) {
  const task = await Task.findOne({
    where: {
      id: taskId,
      userId,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }
  return task;
}

async function updateTask(taskId, userId, taskData) {
  const task = await Task.findOne({
    where: {
      id: taskId,
      userId,
    },
  });
  if (!task) {
    throw new Error("Task not Found");
  }
  await task.update(taskData);
  return task;
}

async function deleteTask(taskId, userId) {
  const task = await Task.findOne({
    where: {
      id: taskId,
      userId,
    },
  });
  if (!task) {
    throw new Error("Task not found");
  }
  await task.destroy();
}

module.exports = {
  createTask,
  updateTask,
  getTasks,
  getTaskById,
  deleteTask,
};
