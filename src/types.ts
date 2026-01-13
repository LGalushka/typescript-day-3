//=== БАЗОВЫЕ ИНТЕРФЕЙСЫ ====
/**
 * Базовый интерфейс для всех сущностей с ID
 * Любой объект в нашей системе имеет уникальный идектификатор
 */

interface BaseEntity {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Интерфейс пользователя
 * Описывает структуру данных о пользователе системы
 */
interface User extends BaseEntity {
  name: string;
  email: string;
  avatar?: string;
}
/**
 * Интерфейс задачи
 * Описывает структуру задачи в системе
 */
interface Task extends BaseEntity {
  title: string;
  description: string;
  userId: number;
  completed: boolean;
}

//Экспортируем для использования других файлах
export type { BaseEntity, User, Task };

/**
 * Интерфейс для комментария к задаче
 * Пользователи могут комментировать задачи
 */
interface Comment extends BaseEntity {
  taskId: number;
  userId: number;
  text: string;
}

/**
 * Интерфейс для проекта
 * Проект может содержать множество задач
 */
interface Project extends BaseEntity {
  name: string;
  description: string;
  ownerId: number;
  memberIds: number[];
}

/**
 * Расширенная задача с привязкой к проекту
 */
interface ProjectTask extends Task {
  projectId: number;
  priority: number;
  tags: string[];
}

export type { Comment, Project, ProjectTask };