
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

import { NotifyService } from '../../../../core/services/notify.service';
import { Todo } from '../../../../core/models/todo.models';
import { TodoDialogComponent } from '../../components/todo-dialog/todo-dialog.component';
import { TodoService } from '../../todo.service';

@Component({
  standalone: true,
  selector: 'app-todo-list',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatDialogModule,
    MatIconModule
],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  loading = false;

  items: Todo[] = [];
  displayedColumns = ['title', 'description', 'completed', 'createdAt', 'actions'];

  // paging
  page = 1;        // backend 1-based
  limit = 10;
  total = 0;

  // search
  searchCtrl = new FormControl<string>('', { nonNullable: true });

  constructor(
    private todos: TodoService,
    private notify: NotifyService,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    // auto search (debounced)
    this.searchCtrl.valueChanges
      .pipe(debounceTime(350), distinctUntilChanged())
      .subscribe(() => {
        this.page = 1;
        this.load();
      });

    this.load();
  }

  load() {
    this.loading = true;
    const search = this.searchCtrl.value?.trim() || undefined;

    this.todos.list({ page: this.page, limit: this.limit, search }).subscribe({
      next: (res) => {
        this.loading = false;
        this.items = res.items;
        this.total = res.meta.total;
      },
      error: (err) => {
        this.loading = false;
        this.notify.error(err?.error?.message ?? 'Failed to load todos');
      },
    });
  }

  openCreate() {
    const ref = this.dialog.open(TodoDialogComponent, {
      width: '520px',
      data: null,
    });

    ref.afterClosed().subscribe((ok) => ok && this.load());
  }

  openEdit(todo: Todo) {
    const ref = this.dialog.open(TodoDialogComponent, {
      width: '520px',
      data: todo,
    });

    ref.afterClosed().subscribe((ok) => ok && this.load());
  }

  toggleCompleted(todo: Todo) {
    this.todos.update(todo.id, { isCompleted: !todo.isCompleted }).subscribe({
      next: () => this.load(),
      error: (err) => this.notify.error(err?.error?.message ?? 'Update failed'),
    });
  }

  remove(todo: Todo) {
    if (!confirm(`Delete "${todo.title}"?`)) return;

    this.todos.remove(todo.id).subscribe({
      next: () => {
        this.notify.success('Deleted');
        // if last item deleted, keep page safe
        if (this.items.length === 1 && this.page > 1) this.page--;
        this.load();
      },
      error: (err) => this.notify.error(err?.error?.message ?? 'Delete failed'),
    });
  }

  onPage(e: PageEvent) {
    this.page = e.pageIndex + 1;   // paginator is 0-based
    this.limit = e.pageSize;
    this.load();
  }
}
