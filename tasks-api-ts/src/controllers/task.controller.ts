import type { Request, Response, NextFunction } from 'express';
import { taskService } from '../services/task.service.js';
import {
  createTaskSchema,
  updateTaskSchema,
  listTasksQuerySchema,
} from '../types/task.types.js';

export const getTasks = (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = listTasksQuerySchema.parse(req.query);
    const tasks = taskService.list(query);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

export const getTaskById = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const task = taskService.getById(id);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const createTask = (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = createTaskSchema.parse(req.body);
    const task = taskService.create(body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

export const updateTask = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const body = updateTaskSchema.parse(req.body);
    const task = taskService.update(id, body);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const deleteTask = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    taskService.delete(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
