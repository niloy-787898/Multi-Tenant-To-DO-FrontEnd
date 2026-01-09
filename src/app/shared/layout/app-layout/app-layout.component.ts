import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../ui/material.module';
import { TokenService } from '../../../core/services/token.service';


@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [CommonModule, RouterModule, MaterialModule],
   templateUrl: './app-layout.component.html',
  styleUrls: ['./app-layout.component.css']
})
export class AppLayoutComponent {
  year = new Date().getFullYear();

  constructor(public tokens: TokenService, private router: Router) {}

  logout() {
    this.tokens.clear();
    this.router.navigate(['/auth/login']);
  }
}
