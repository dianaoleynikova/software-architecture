class Task {
  constructor({
    id,
    title,
    description,
    status = "NEW",
    createdAt = new Date().toISOString(),
  }) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status; // NEW | IN_PROGRESS | DONE
    this.createdAt = createdAt;
  }
}

module.exports = Task;
