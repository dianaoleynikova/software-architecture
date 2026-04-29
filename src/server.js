const http = require("http");
const TaskRepository = require("./repository/TaskRepository");
const TaskService = require("./service/TaskService");
const TaskController = require("./controller/TaskController");

const taskRepository = new TaskRepository();
const taskService = new TaskService(taskRepository);
const taskController = new TaskController(taskService);

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject({ status: 400, message: "Невалідний JSON" });
      }
    });
  });
}

function createRes(res) {
  return {
    json(statusCode, data) {
      res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
      });
      res.end(JSON.stringify(data, null, 2));
    },
  };
}

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const resHelper = createRes(res);
  const url = req.url.split("?")[0];
  const method = req.method;

  console.log(`[${new Date().toISOString()}] ${method} ${url}`);

  try {
    if (method === "GET" && url === "/tasks") {
      return taskController.getAllTasks(req, resHelper);
    }

    if (method === "GET" && /^\/tasks\/\d+$/.test(url)) {
      const id = parseInt(url.split("/")[2]);
      return taskController.getTaskById(req, resHelper, id);
    }

    if (method === "POST" && url === "/tasks") {
      const body = await parseBody(req);
      return taskController.createTask(req, resHelper, body);
    }

    if (method === "PUT" && /^\/tasks\/\d+$/.test(url)) {
      const id = parseInt(url.split("/")[2]);
      const body = await parseBody(req);
      return taskController.updateTask(req, resHelper, id, body);
    }

    if (method === "DELETE" && /^\/tasks\/\d+$/.test(url)) {
      const id = parseInt(url.split("/")[2]);
      return taskController.deleteTask(req, resHelper, id);
    }

    resHelper.json(404, { error: "Маршрут не знайдено" });
  } catch (err) {
    resHelper.json(err.status || 500, {
      error: err.message || "Внутрішня помилка сервера",
    });
  }
});

server.listen(PORT, () => {
  console.log(`Task Manager API запущено на http://localhost:${PORT}`);
  console.log("GET    /tasks");
  console.log("GET    /tasks/:id");
  console.log("POST   /tasks");
  console.log("PUT    /tasks/:id");
  console.log("DELETE /tasks/:id");
});

module.exports = server;
