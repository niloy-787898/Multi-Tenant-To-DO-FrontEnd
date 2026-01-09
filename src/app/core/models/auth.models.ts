export type ApiResponse<T> =
  | { success: true; data: T; path?: string; timestamp?: string }
  | T;


export interface RegisterRequest {
  tenantName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken?: string;
}
