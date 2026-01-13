import type { User, Task, Project, ProjectTask } from './types.js';
import { UserRole, TaskStatus, TaskPriority } from './enums.js';



// ==== СОЗДАНИЕ ПОЛЬЗОВАТЕЛЯ ===
const user1: User = {
  id: 1,
  name: "Иван Петров",
  email: "ivan@example.com",
  avatar: "https://example.com/avatar1.jpg",
  createdAt: new Date(),
  updatedAt: new Date(),
  role: UserRole.Admin
};

// пользователь без аватара (необязательное поле)
const user2: User = {
  id: 2,
  name: "Мария Сидорова",
  email: "maria@example.com",
  createdAt: new Date(),
  updatedAt: new Date(),
  role: UserRole.Developer
};

// ====  СОЗДАНИЕ ПРОЕКТА ====
const project: Project = {
  id: 1,
  name: "Разработка веб-прилоложений",
  description: "Создание SaaS платформы для управления задачами",
  ownerId: user1.id,
  memberIds: [user1.id, user2.id],
  createdAt: new Date(),
  updatedAt: new Date()
};

// ==== СОЗДАНИЕ ЗАДАЧИ ====
const task: ProjectTask = {
  id: 1,
  title: "Настроить TypeScript",
  description: "Изучить и настроить TypeScript в проекте",
  userId: user1.id,
  projectId: project.id,
  completed: false,
  priority: TaskPriority.Critical,
  tags: ["setup", "typescript"],
  createdAt: new Date(),
  updatedAt: new Date(),
  status: TaskStatus.Todo
}


// ==== ФУНКЦИЯ ДЛЯ ВЫВОДА ИНФОРМАЦИИ ====
function displayTask(task: ProjectTask, user: User): void {
  console.log(`
    📋 Задача: ${task.title}
    👤 Исполнитель: ${user.name}
    🎯 Приоритет: ${task.priority}/5
    📅 Создана: ${task.createdAt.toLocaleDateString()}
    ✅ Статус: ${task.completed ? "Завершена" : "В работе"}
    `);  
}

//Вызов функции
displayTask(task, user1)


