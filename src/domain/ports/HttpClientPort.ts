import type { AccessToken, Token } from "../model/AccessToken";

export interface HttpRequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, any>;
  body?: any;
}

export interface HttpClientPort {
  get<T>(url: string, config?: HttpRequestConfig): Promise<{ data: T }>;
  post<T>(url: string, body?: any, config?: HttpRequestConfig): Promise<{ data: T }>;
  put<T>(url: string, body?: any, config?: HttpRequestConfig): Promise<{ data: T }>;
  patch<T>(url: string, body?: any, config?: HttpRequestConfig): Promise<{ data: T }>;
  delete<T>(url: string, config?: HttpRequestConfig): Promise<{ data: T }>;
  refreshToken: (accessToken: Token, refreshToken: Token) => Promise<AccessToken>
}