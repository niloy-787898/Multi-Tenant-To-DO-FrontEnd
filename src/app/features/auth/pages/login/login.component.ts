import { Component, OnInit } from '@angular/core';
import { unwrap } from '../../../../core/services/api-unwrap';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { NotifyService } from '../../../../core/services/notify.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../../../shared/ui/material.module';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
   imports: [CommonModule, ReactiveFormsModule, RouterModule, MaterialModule],
})
export class LoginComponent {

loading = false;

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private notify: NotifyService,
    private router: Router,
  ) {}

  submit() {
    if (this.form.invalid) return;
    this.loading = true;

    this.auth.login(this.form.getRawValue() as any).subscribe({
      next: (res: any) => {
        // if backend uses ResponseInterceptor, res might be wrapped
        unwrap(res);
        this.notify.success('Logged in');
        this.router.navigate(['/todos']);
        this.loading = false;
      },
      error: (err: { error: { message: any; }; }) => {
        this.notify.error(err?.error?.message || 'Login failed');
        this.loading = false;
      },
    });
  }
}
