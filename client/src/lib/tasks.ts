import { api } from './api';
import type { Task, TaskListResponse, TaskStatus } from '../types/tasks';

export type TaskQuery = {
  page?: number;
  limit?: number;
  status?: TaskStatus;
  search?: string;
};

export const listTasks = async (query: TaskQuery): Promise<TaskListResponse> => {
  const res = await api.get('/tasks', { params: query });
  return res.data as TaskListResponse;
};

export const createTask = async (payload: { title: string; description?: string }): Promise<Task> => {
  const res = await api.post('/tasks', payload);
  return res.data as Task;
};

export const updateTask = async (id: string, payload: { title?: string; description?: string; status?: TaskStatus }): Promise<Task> => {
  const res = await api.patch(`/tasks/${id}`, payload);
  return res.data as Task;
};

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};

export const toggleTask = async (id: string): Promise<Task> => {
  const res = await api.patch(`/tasks/${id}/toggle`);
  return res.data as Task;
};
