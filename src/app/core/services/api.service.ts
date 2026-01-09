import { Injectable } from '@angular/core';
import { HttpClient, HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';

type BodyOptions = {
  headers?: HttpHeaders | Record<string, string | string[]>;
  params?: HttpParams | Record<string, string | number | boolean>;
  context?: HttpContext;
  withCredentials?: boolean;
  reportProgress?: boolean;
  responseType?: 'json';
};

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  get<T>(path: string, options: BodyOptions = {}) {
    return this.http.get<T>(`${this.base}${path}`, {
      ...options,
      observe: 'body' as const,
    });
  }

  post<T>(path: string, body: any, options: BodyOptions = {}) {
    return this.http.post<T>(`${this.base}${path}`, body, {
      ...options,
      observe: 'body' as const,
    });
  }

  patch<T>(path: string, body: any, options: BodyOptions = {}) {
    return this.http.patch<T>(`${this.base}${path}`, body, {
      ...options,
      observe: 'body' as const,
    });
  }

  delete<T>(path: string, options: BodyOptions = {}) {
    return this.http.delete<T>(`${this.base}${path}`, {
      ...options,
      observe: 'body' as const,
    });
  }
}
