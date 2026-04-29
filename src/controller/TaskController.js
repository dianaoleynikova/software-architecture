/**

- Controller — обробляє HTTP-запити та повертає відповіді
- Правило: Controller → Service (ніколи напряму до Repository!)
  */
class TaskController {
  constructor(taskService) {
    this.taskService = taskService;
  }

  // GET /tasks
  getAllTasks(req, res) {
    const tasks = this.taskService.getAllTasks();
    res.json(200, tasks);
  }

  // GET /tasks/:id
  getTaskById(req, res, id) {
    try {
      const task = this.taskService.getTaskById(id);
      res.json(200, task);
    } catch (err) {
      res.json(err.status || 500, { error: err.message });
    }
  }

  // POST /tasks
  createTask(req, res, body) {
    try {
      const task = this.taskService.createTask(body);
      res.json(201, task);
    } catch (err) {
      res.json(err.status || 500, { error: err.message });
    }
  }

  // PUT /tasks/:id
  updateTask(req, res, id, body) {
    try {
      const task = this.taskService.updateTask(id, body);
      res.json(200, task);
    } catch (err) {
      res.json(err.status || 500, { error: err.message });
    }
  }

  // DELETE /tasks/:id
  deleteTask(req, res, id) {
    try {
      this.taskService.deleteTask(id);
      res.json(200, { message: `Задачу з id=${id} видалено` });
    } catch (err) {
      res.json(err.status || 500, { error: err.message });
    }
  }
}

module.exports = TaskController;
