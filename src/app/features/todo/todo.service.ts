import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { unwrap } from '../../core/services/api-unwrap';
import {
  Todo,
  TodoListResult,
  CreateTodoRequest,
  UpdateTodoRequest,
} from '../../core/models/todo.models';

@Injectable({ providedIn: 'root' })
export class TodoService {
  constructor(private api: ApiService) {}

  list(params: { page: number; limit: number; search?: string }) {
    const search = params.search?.trim() ?? '';
    const qs = `page=${params.page}&limit=${params.limit}&search=${encodeURIComponent(search)}`;

    return this.api.get<any>(`/todos?${qs}`).pipe(map(unwrap<TodoListResult>));
  }

  create(dto: CreateTodoRequest) {
    return this.api.post<any>('/todos', dto).pipe(map(unwrap<Todo>));
  }

  update(id: string, dto: UpdateTodoRequest) {
    return this.api.patch<any>(`/todos/${id}`, dto).pipe(map(unwrap<Todo>));
  }

  remove(id: string) {
    return this.api.delete<any>(`/todos/${id}`).pipe(map(unwrap<{ deleted: boolean }>));
  }
}
