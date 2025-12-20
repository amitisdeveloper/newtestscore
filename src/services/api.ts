import axios, { AxiosInstance, AxiosResponse } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

interface ApiResponse<T> {
  message: string;
  data?: T;
}

interface ApiError {
  message: string;
  status: number;
}

class ApiClient {
  private static instance: ApiClient;
  private axiosInstance: AxiosInstance;

  private constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const accessToken = localStorage.getItem('accessToken');
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle errors
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        const apiError: ApiError = {
          message: error.response?.data?.error || error.response?.data?.message || 'An error occurred',
          status: error.response?.status || 500,
        };
        throw apiError;
      }
    );
  }

  static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }

  async get<T>(endpoint: string, params?: Record<string, unknown>): Promise<T> {
    const response = await this.axiosInstance.get(endpoint, { params });
    return response.data.data || response.data;
  }

  async post<T>(endpoint: string, data?: Record<string, unknown>): Promise<T> {
    const response = await this.axiosInstance.post(endpoint, data);
    return response.data.data || response.data;
  }

  async put<T>(endpoint: string, data?: Record<string, unknown>): Promise<T> {
    const response = await this.axiosInstance.put(endpoint, data);
    return response.data.data || response.data;
  }

  async patch<T>(endpoint: string, data?: Record<string, unknown>): Promise<T> {
    const response = await this.axiosInstance.patch(endpoint, data);
    return response.data.data || response.data;
  }

  async delete<T>(endpoint: string): Promise<T> {
    const response = await this.axiosInstance.delete(endpoint);
    return response.data.data || response.data;
  }
}

export const apiClient = ApiClient.getInstance();
