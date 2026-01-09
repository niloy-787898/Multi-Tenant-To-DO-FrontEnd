import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './ui/material.module';
import { RouterModule } from '@angular/router';
import { AppShellComponent } from './components/app-shell/app-shell.component';

@NgModule({
  declarations: [AppShellComponent],
  imports: [CommonModule, MaterialModule, RouterModule],
  exports: [MaterialModule, AppShellComponent],
})
export class SharedModule {}
