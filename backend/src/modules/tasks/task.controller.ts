import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth.middleware';
import * as taskService from './task.service';

export const create = async (req: AuthRequest, res: Response) => {
  const task = await taskService.createTask(
    req.body.title,
    req.user!.id
  );
  res.status(201).json(task);
};

export const getAll = async (req: AuthRequest, res: Response) => {
  const { page, limit, status, search } = req.query;

  const tasks = await taskService.getTasks(
    req.user!.id,
    Number(page) || 1,
    Number(limit) || 10,
    status as string,
    search as string
  );

  res.json(tasks);
};

export const getOne = async (req: AuthRequest, res: Response) => {
  const task = await taskService.getTaskById(
    req.params.id,
    req.user!.id
  );

  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
};

export const update = async (req: AuthRequest, res: Response) => {
  await taskService.updateTask(
    req.params.id,
    req.user!.id,
    req.body.title
  );
  res.json({ message: 'Task updated' });
};

export const remove = async (req: AuthRequest, res: Response) => {
  await taskService.deleteTask(req.params.id, req.user!.id);
  res.json({ message: 'Task deleted' });
};

export const toggle = async (req: AuthRequest, res: Response) => {
  const task = await taskService.toggleTask(
    req.params.id,
    req.user!.id
  );
  res.json(task);
};
