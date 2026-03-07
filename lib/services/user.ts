/**
 * User Service - User account operations
 */

import type { HTTPClient } from "../utils/http";
import type { Template, SuccessResponse, APIResponse } from "../types";

export class UserService {
  constructor(private readonly client: HTTPClient) {}

  async getBalance(): Promise<number> {
    const response = await this.client.get<APIResponse<{ balance: number }>>(
      "/api/user/get-limit",
    );
    return response?.data?.balance ?? 0;
  }

  async getNicknames(): Promise<readonly string[]> {
    const response = await this.client.get<string[]>("/api/nick/me");
    return Array.isArray(response) ? response : [];
  }

  async getTemplates(): Promise<readonly Template[]> {
    const response = await this.client.get<
      SuccessResponse<readonly Template[]>
    >("/api/user/templates");
    return response?.result ?? [];
  }

  async createTemplate(template: string): Promise<{ template: string }> {
    return this.client.postForm<{ template: string }>("/api/user/template", {
      template,
    });
  }
}
