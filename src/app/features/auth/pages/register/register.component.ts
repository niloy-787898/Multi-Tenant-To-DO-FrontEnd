import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MaterialModule } from '../../../../shared/ui/material.module';
import { unwrap } from '../../../../core/services/api-unwrap';
import { AuthService } from '../../../../core/services/auth.service';
import { NotifyService } from '../../../../core/services/notify.service';

@Component({
    standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterModule, MaterialModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent  {

 loading = false;

  form = this.fb.group({
    tenantName: ['', [Validators.required, Validators.minLength(2)]],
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

    this.auth.register(this.form.getRawValue() as any).subscribe({
      next: (res: any) => {
        unwrap(res);
        this.notify.success('Registered');
        this.router.navigate(['/todos']);
        this.loading = false;
      },
      error: (err: { error: { message: any; }; }) => {
        this.notify.error(err?.error?.message || 'Register failed');
        this.loading = false;
      },
    });
  }
}
