import { Injectable } from '@angular/core';
import { map, tap } from 'rxjs';
import { ApiService } from './api.service';
import { TokenService } from './token.service';
import { LoginRequest, RegisterRequest, TokenResponse, ApiResponse } from '../models/auth.models';

function unwrap<T>(res: ApiResponse<T>): T {
  if (res && typeof res === 'object' && 'success' in res && 'data' in res) {
    return (res as any).data as T;
  }
  return res as T;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private api: ApiService, private tokens: TokenService) {}

  register(dto: RegisterRequest) {
    return this.api.post<ApiResponse<TokenResponse>>('/auth/register', dto).pipe(
      map(unwrap),
      tap((res) => this.tokens.setTokens(res.accessToken, res.refreshToken)),
    );
  }

  login(dto: LoginRequest) {
    return this.api.post<ApiResponse<TokenResponse>>('/auth/login', dto).pipe(
      map(unwrap),
      tap((res) => this.tokens.setTokens(res.accessToken, res.refreshToken)),
    );
  }

  logout() {
    this.tokens.clear();
  }
}
