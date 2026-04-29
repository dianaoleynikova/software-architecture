const Task = require("../model/Task");

class TaskRepository {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  findAll() {
    return this.tasks;
  }

  findById(id) {
    return this.tasks.find((t) => t.id === id) || null;
  }

  create(data) {
    const task = new Task({
      id: this.nextId++,
      title: data.title,
      description: data.description,
      status: data.status || "NEW",
    });
    this.tasks.push(task);
    return task;
  }

  update(id, data) {
    const task = this.findById(id);
    if (!task) return null;
    if (data.title !== undefined) task.title = data.title;
    if (data.description !== undefined) task.description = data.description;
    if (data.status !== undefined) task.status = data.status;
    return task;
  }

  delete(id) {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) return false;
    this.tasks.splice(index, 1);
    return true;
  }
}

module.exports = TaskRepository;
