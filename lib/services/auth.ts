/**
 * Auth Service - Authentication operations
 */

import type { HTTPClient } from "../utils/http";
import type { AuthResponse, UserInfo, APIResponse } from "../types";

export class AuthService {
  constructor(
    private readonly client: HTTPClient,
    private readonly credentials: { email: string; password: string },
  ) {}

  async login(): Promise<string> {
    const response = await this.client.postForm<AuthResponse>(
      "/api/auth/login",
      {
        email: this.credentials.email,
        password: this.credentials.password,
      },
    );

    const token = response?.data?.token;
    if (!token) {
      throw new Error("Authentication failed: Invalid credentials");
    }

    return token;
  }

  async refresh(): Promise<string> {
    const response = await this.client.patch<AuthResponse>("/api/auth/refresh");

    const token = response?.data?.token;
    if (!token) {
      throw new Error("Token refresh failed");
    }

    return token;
  }

  async getUser(): Promise<UserInfo> {
    const response =
      await this.client.get<APIResponse<UserInfo>>("/api/auth/user");

    if (!response?.data) {
      throw new Error("Failed to get user info");
    }

    return response.data;
  }
}
