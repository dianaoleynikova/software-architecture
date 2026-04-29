const VALID_STATUSES = ["NEW", "IN_PROGRESS", "DONE"];

class TaskService {
  constructor(taskRepository) {
    this.taskRepository = taskRepository;
  }

  getAllTasks() {
    return this.taskRepository.findAll();
  }

  getTaskById(id) {
    const task = this.taskRepository.findById(id);
    if (!task) throw { status: 404, message: `Задачу з id=${id} не знайдено` };
    return task;
  }

  createTask(data) {
    if (!data.title || data.title.trim() === "") {
      throw { status: 400, message: "Поле title є обовязковим" };
    }
    if (!data.description || data.description.trim() === "") {
      throw { status: 400, message: "Поле description є обовязковим" };
    }
    if (data.status && !VALID_STATUSES.includes(data.status)) {
      throw {
        status: 400,
        message: `Статус має бути одним із: ${VALID_STATUSES.join(", ")}`,
      };
    }
    return this.taskRepository.create(data);
  }

  updateTask(id, data) {
    this.getTaskById(id);
    if (data.status && !VALID_STATUSES.includes(data.status)) {
      throw {
        status: 400,
        message: `Статус має бути одним із: ${VALID_STATUSES.join(", ")}`,
      };
    }
    return this.taskRepository.update(id, data);
  }

  deleteTask(id) {
    this.getTaskById(id);
    this.taskRepository.delete(id);
  }
}

module.exports = TaskService;
