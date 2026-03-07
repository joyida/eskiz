/**
 * HTTP Client - Zero-dependency, using native fetch
 */

import type { HTTPClientConfig, RequestConfig } from "../types";

export class HTTPClient {
  private readonly baseURL: string;
  private readonly timeout: number;
  private readonly defaultHeaders: Map<string, string>;

  constructor(config: HTTPClientConfig) {
    this.baseURL = config.baseURL;
    this.timeout = config.timeout ?? 30000;
    this.defaultHeaders = new Map(Object.entries(config.headers ?? {}));
    this.defaultHeaders.set("User-Agent", "eskiz-sms/0.1.0");
  }

  setHeader(key: string, value: string): void {
    this.defaultHeaders.set(key, value);
  }

  removeHeader(key: string): void {
    this.defaultHeaders.delete(key);
  }

  async get<T>(path: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(path, { method: "GET", ...config });
  }

  async post<T>(
    path: string,
    body?: unknown,
    config?: RequestConfig,
  ): Promise<T> {
    return this.request<T>(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...config?.headers },
      body: body ? JSON.stringify(body) : undefined,
      signal: config?.signal,
    });
  }

  async postForm<T>(
    path: string,
    data: Record<string, unknown>,
    config?: RequestConfig,
  ): Promise<T> {
    const formData = new FormData();

    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    }

    return this.request<T>(path, {
      method: "POST",
      body: formData,
      headers: config?.headers,
      signal: config?.signal,
    });
  }

  async patch<T>(
    path: string,
    body?: unknown,
    config?: RequestConfig,
  ): Promise<T> {
    return this.request<T>(path, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...config?.headers },
      body: body ? JSON.stringify(body) : undefined,
      signal: config?.signal,
    });
  }

  private async request<T>(
    path: string,
    init: RequestInit & RequestConfig,
  ): Promise<T> {
    const url = new URL(path, this.baseURL);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const headers = new Headers(init.headers);
      for (const [key, value] of this.defaultHeaders) {
        if (!headers.has(key)) {
          headers.set(key, value);
        }
      }

      const response = await fetch(url.toString(), {
        ...init,
        headers,
        signal: init.signal ?? controller.signal,
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown error");
        throw new Error(
          `HTTP ${response.status}: ${response.statusText} - ${errorText}`,
        );
      }

      const contentType = response.headers.get("content-type");

      if (contentType?.includes("application/json")) {
        return (await response.json()) as T;
      }

      return (await response.text()) as T;
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        throw new Error("Request timeout");
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }
}
