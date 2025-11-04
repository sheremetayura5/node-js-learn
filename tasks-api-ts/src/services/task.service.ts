import { randomUUID } from 'node:crypto';
import type { Task, CreateTaskInput, UpdateTaskInput, ListTasksQuery } from '../types/task.types.js';

export class NotFoundError extends Error {
  status = 404 as const;
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

class TaskService {
  private tasks: Task[] = [];

  list(query: ListTasksQuery = {}): Task[] {
    let result = [...this.tasks];

    if (query.status) {
      result = result.filter((t) => t.status === query.status);
    }
    if (query.priority) {
      result = result.filter((t) => t.priority === query.priority);
    }
    if (query.createdAt) {
      const filter = query.createdAt;
      // Support exact ISO or date prefix (YYYY-MM-DD)
      result = result.filter((t) => t.createdAt.startsWith(filter));
    }

    return result;
  }

  getById(id: string): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new NotFoundError(`Task with id ${id} not found`);
    return task;
  }

  create(input: CreateTaskInput): Task {
    const now = new Date().toISOString();
    const task: Task = {
      id: randomUUID(),
      title: input.title,
      description: input.description,
      status: input.status ?? 'todo',
      priority: input.priority ?? 'medium',
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.unshift(task);
    return task;
  }

  update(id: string, input: UpdateTaskInput): Task {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new NotFoundError(`Task with id ${id} not found`);
    const current = this.tasks[index];
    const updated: Task = {
      ...current,
      ...input,
      updatedAt: new Date().toISOString(),
    };
    this.tasks[index] = updated;
    return updated;
  }

  delete(id: string): void {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new NotFoundError(`Task with id ${id} not found`);
    this.tasks.splice(index, 1);
  }
}

export const taskService = new TaskService();
