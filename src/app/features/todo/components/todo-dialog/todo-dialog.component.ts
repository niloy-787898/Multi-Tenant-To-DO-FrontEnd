import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { TodoService } from '../../todo.service';
import { NotifyService } from '../../../../core/services/notify.service';
import { Todo } from '../../../../core/models/todo.models';

export type TodoDialogData =
  | { mode: 'create' }
  | { mode: 'edit'; todo: Todo };

@Component({
  standalone: true,
  selector: 'app-todo-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './todo-dialog.component.html',
  styleUrls: ['./todo-dialog.component.css']
})
export class TodoDialogComponent {
  loading = false;
  isEdit = !!this.data;

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
  });


  constructor(
    private fb: FormBuilder,
    private todos: TodoService,
    private notify: NotifyService,
    private ref: MatDialogRef<TodoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Todo | null,
  ) {
    if (data) {
      this.form.patchValue({
        title: data.title,
        description: data.description ?? '',
      });
    }
  }

  cancel() {
    this.ref.close(false);
  }

  save() {
    if (this.form.invalid) return;

    this.loading = true;

    const raw = this.form.getRawValue();
    const dto = {
      title: raw.title,
      description: raw.description.trim() ? raw.description : null,
    };

    const req$ = this.data
      ? this.todos.update(this.data.id, dto)
      : this.todos.create(dto);

    req$.subscribe({
      next: () => {
        this.loading = false;
        this.notify.success(this.data ? 'Updated' : 'Created');
        this.ref.close(true);
      },
      error: (err) => {
        this.loading = false;
        this.notify.error(err?.error?.message ?? 'Save failed');
      },
    });
  }

}
