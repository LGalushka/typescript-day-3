//=== БАЗОВЫЕ ИНТЕРФЕЙСЫ ====
/**
 * Базовый интерфейс для всех сущностей с ID
 * Любой объект в нашей системе имеет уникальный идектификатор
 */

interface BaseEntity {
  id: number;
  createAt: Date;
  updateAt: Date;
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

