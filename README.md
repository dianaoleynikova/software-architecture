Task Manager API
Монолітний CRUD-застосунок з шаровою архітектурою, написаний на Node.js без зовнішніх залежностей.
Лабораторна робота №1 

Зміст
	•	Про проект
	•	Архітектура
	•	Структура проекту
	•	Запуск
	•	API ендпойнти
	•	Приклади запитів
	•	Модель даних

Про проект
Task Manager — бекенд-сервер для керування задачами. Підтримує повний набір CRUD-операцій через REST API. Дані зберігаються в пам’яті (in-memory), база даних не використовується.
Стек:
	•	Node.js v22+
	•	Вбудований модуль http (без Express та інших залежностей)

Архітектура
Проект реалізований за принципом шарової архітектури (Layered Architecture). Кожен шар має чітку відповідальність і залежить тільки від шару нижче.

HTTP Request
     ↓
Controller        ← приймає запити, повертає відповіді
     ↓
Service           ← бізнес-логіка, валідація
     ↓
Repository        ← робота з даними
     ↓
In-Memory Store   ← масив в пам'яті

Model             ← спільна сутність для всіх шарів


Архітектурні обмеження:
	•	❌ Controller не може звертатись до Repository напряму
	•	❌ Бізнес-логіка не може знаходитись у Controller
	•	✅ Єдиний дозволений порядок: Controller → Service → Repository

Структура проекту

task-manager/
├── index.js                        # Точка входу
└── src/
    ├── server.js                   # HTTP сервер та маршрутизація
    ├── controller/
    │   └── TaskController.js       # Обробка HTTP-запитів
    ├── service/
    │   └── TaskService.js          # Бізнес-логіка та валідація
    ├── repository/
    │   └── TaskRepository.js       # Зберігання даних в пам'яті
    └── model/
        └── Task.js                 # Модель сутності Task


Запуск

git clone https://github.com/dianaoleynikova/software-architecture.git
cd software-architecture/lab1/task-manager
node index.js


Сервер запуститься на http://localhost:3000

API ендпойнти



|Метод |URL         |Статус         |Опис                 |
|------|------------|---------------|---------------------|
|GET   |`/tasks`    |200            |Отримати всі задачі  |
|GET   |`/tasks/:id`|200 / 404      |Отримати задачу за id|
|POST  |`/tasks`    |201 / 400      |Створити нову задачу |
|PUT   |`/tasks/:id`|200 / 400 / 404|Оновити задачу       |
|DELETE|`/tasks/:id`|200 / 404      |Видалити задачу      |

Приклади запитів
Створити задачу

curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Зробити ЛР","description":"Написати звіт","status":"IN_PROGRESS"}'


Відповідь 201:

{
  "id": 1,
  "title": "Зробити ЛР",
  "description": "Написати звіт",
  "status": "IN_PROGRESS",
  "createdAt": "2026-03-10T19:43:08.966Z"
}


Отримати всі задачі

curl http://localhost:3000/tasks


Отримати задачу за id

curl http://localhost:3000/tasks/1


Якщо не знайдено 404:

{
  "error": "Задачу з id=1 не знайдено"
}


Оновити задачу

curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"DONE"}'


Видалити задачу

curl -X DELETE http://localhost:3000/tasks/1


Відповідь 200:

{
  "message": "Задачу з id=1 видалено"
}


Модель даних
Task



|Поле         |Тип   |Обов’язкове|Опис                                              |
|-------------|------|-----------|--------------------------------------------------|
|`id`         |number|—          |Унікальний ідентифікатор (генерується автоматично)|
|`title`      |string|✅          |Назва задачі                                      |
|`description`|string|✅          |Опис задачі                                       |
|`status`     |string|—          |Статус задачі (за замовчуванням `NEW`)            |
|`createdAt`  |string|—          |Дата створення ISO 8601 (генерується автоматично) |

Допустимі значення status



|Значення     |Опис                          |
|-------------|------------------------------|
|`NEW`        |Нова задача (за замовчуванням)|
|`IN_PROGRESS`|В процесі виконання           |
|`DONE`       |Виконано                      |
