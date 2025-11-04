import { z } from 'zod';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';
dayjs.extend(customParseFormat);

export const statusEnum = z.enum(['todo', 'inProgress', 'done']);
export type Status = z.infer<typeof statusEnum>;

export const priorityEnum = z.enum(['low', 'medium', 'high']);
export type Priority = z.infer<typeof priorityEnum>;

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  createdAt: string; 
  updatedAt: string; 
}

export const createTaskSchema = z.object({
  title: z.string().min(1, 'title is required'),
  description: z.string().trim().optional(),
  status: statusEnum.default('todo').optional(),
  priority: priorityEnum.default('medium').optional(),
});
export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const updateTaskSchema = z
  .object({
    title: z.string().min(1).optional(),
    description: z.string().trim().optional(),
    status: statusEnum.optional(),
    priority: priorityEnum.optional(),
  })
  .refine((obj: Record<string, unknown>) => Object.keys(obj).length > 0, {
    message: 'At least one field must be provided to update',
  });
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

const createdAtFilter = z
  .string()
  .trim()
  .refine(
    (s: string) => dayjs(s, 'YYYY-MM-DD', true).isValid() || (s.includes('T') && dayjs(s).isValid()),
    'createdAt must be ISO datetime or YYYY-MM-DD'
  );

export const listTasksQuerySchema = z.object({
  createdAt: createdAtFilter.optional(),
  status: statusEnum.optional(),
  priority: priorityEnum.optional(),
});
export type ListTasksQuery = z.infer<typeof listTasksQuerySchema>;
