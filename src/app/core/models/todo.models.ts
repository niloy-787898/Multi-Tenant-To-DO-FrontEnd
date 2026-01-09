export interface Todo {
  id: string;
  title: string;
  description?: string | null;
  isCompleted: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface TodoListResult {
  items: Todo[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

export interface CreateTodoRequest {
  title: string;
  description?: string | null;
}

export interface UpdateTodoRequest {
  title?: string;
  description?: string | null;
  isCompleted?: boolean;
}
