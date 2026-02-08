export interface CreateTaskRequest {
  title: string;
  description?: string;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: 'PENDING' | 'COMPLETED';
}

export interface TaskQuery {
  page?: number;
  limit?: number;
  status?: 'PENDING' | 'COMPLETED';
  search?: string;
}
