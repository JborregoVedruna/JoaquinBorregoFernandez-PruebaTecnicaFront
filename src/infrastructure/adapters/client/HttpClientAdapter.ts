import axios, { type AxiosInstance } from "axios";
import { MainConverter } from "../converters/MainConverter";
import type { AccessToken, Token } from "../../../domain/model/AccessToken";
import type { HttpClientPort, HttpRequestConfig } from "../../../domain/ports/HttpClientPort";

const url = import.meta.env.VITE_BACKEND_PATH;
const apiPath = import.meta.env.VITE_API_PATH;
const authPath = import.meta.env.VITE_AUTH_PATH;

export class HttpClientAdapter implements HttpClientPort {
    private static instance: HttpClientAdapter;
    public client: AxiosInstance;
    private isRefreshing = false;
    private failedQueue: any[] = [];

    private constructor() {
        this.client = axios.create({
            baseURL: url + apiPath,
            headers: {
                "Content-Type": "application/json",
            },
        });

        this.client.interceptors.request.use((config) => {
            const isRefreshRequest = config.url?.includes(`${authPath}/refresh`);
            const token = localStorage.getItem('access_token');
            if (token && !isRefreshRequest) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });

        this.client.interceptors.response.use(
            (response) => response,
            async (error) => {
                const originalRequest = error.config;
                const isRefreshRequest = originalRequest.url?.includes(`${authPath}/refresh`);

                if (error.response?.status === 401 && !originalRequest._retry && !isRefreshRequest) {
                    if (this.isRefreshing) {
                        return new Promise((resolve, reject) => {
                            this.failedQueue.push({ resolve, reject });
                        })
                            .then((token) => {
                                originalRequest.headers.Authorization = `Bearer ${token}`;
                                return this.client(originalRequest);
                            })
                            .catch((err) => {
                                throw err;
                            });
                    }

                    originalRequest._retry = true;
                    this.isRefreshing = true;

                    const refreshToken = localStorage.getItem('refresh_token') as Token;

                    if (refreshToken) {
                        try {
                            const newAccessToken = await this.refreshToken(refreshToken);
                            if (newAccessToken.access_token && newAccessToken.refresh_token) {
                                localStorage.setItem('access_token', newAccessToken.access_token);
                                localStorage.setItem('refresh_token', newAccessToken.refresh_token);
                                
                                this.processQueue(null, newAccessToken.access_token);
                                originalRequest.headers.Authorization = `Bearer ${newAccessToken.access_token}`;
                                return this.client(originalRequest);
                            }
                        } catch (refreshError) {
                            this.processQueue(refreshError, null);
                            throw refreshError;
                        } finally {
                            this.isRefreshing = false;
                        }
                    }
                }
                throw error;
            }
        );

    }

    public static getInstance(): HttpClientAdapter {
        if (!HttpClientAdapter.instance) {
            HttpClientAdapter.instance = new HttpClientAdapter();
        }
        return HttpClientAdapter.instance;
    }

    async get<T = any>(url: string, config?: HttpRequestConfig): Promise<{ data: T }> {
        return this.client.get<T>(url, config);
    }

    async post<T = any>(url: string, body?: any, config?: HttpRequestConfig): Promise<{ data: T }> {
        return this.client.post<T>(url, body, config);
    }

    async put<T = any>(url: string, body?: any, config?: HttpRequestConfig): Promise<{ data: T }> {
        return this.client.put<T>(url, body, config);
    }

    async patch<T = any>(url: string, body?: any, config?: HttpRequestConfig): Promise<{ data: T }> {
        return this.client.patch<T>(url, body, config);
    }

    async delete<T = any>(url: string, config?: HttpRequestConfig): Promise<{ data: T }> {
        return this.client.delete<T>(url, config);
    }

    async refreshToken(refreshToken: Token): Promise<AccessToken> {
        const response = await this.post(`${authPath}/refresh`, { refreshToken });
        console.log(response)
        return MainConverter.toAccessToken(response.data);
    }

    private processQueue(error: any, token: string | null = null): void {
        this.failedQueue.forEach((prom) => {
            if (error) {
                prom.reject(error);
            } else {
                prom.resolve(token);
            }
        });

        this.failedQueue = [];
    }

}
