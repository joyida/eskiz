/**
 * Messages Service - Message query and status operations
 */

import type { HTTPClient } from "../utils/http";
import type {
  MessageStatus,
  ListMessagesParams,
  PaginatedMessages,
  ListByDispatchParams,
  DispatchStatusParams,
  DispatchStatus,
  SystemLogs,
  APIResponse,
} from "../types";

export class MessagesService {
  constructor(private readonly client: HTTPClient) {}

  async getStatus(id: string | number): Promise<MessageStatus> {
    const response = await this.client.get<APIResponse<MessageStatus>>(
      `/api/message/sms/status_by_id/${id}`,
    );

    if (!response?.data) {
      throw new Error("Failed to get message status");
    }

    return response.data;
  }

  async list(params: ListMessagesParams = {}): Promise<PaginatedMessages> {
    const response = await this.client.postForm<APIResponse<PaginatedMessages>>(
      "/api/message/sms/get-user-messages",
      {
        start_date: params.start_date,
        end_date: params.end_date,
        page_size: params.page_size ?? 20,
        count: params.count ?? 0,
      },
    );

    if (!response?.data) {
      throw new Error("Failed to list messages");
    }

    return response.data;
  }

  async listByDispatch(params: ListByDispatchParams): Promise<unknown> {
    return this.client.postForm(
      "/api/message/sms/get-user-messages-by-dispatch",
      {
        dispatch_id: params.dispatch_id,
        count: params.count ?? 0,
      },
    );
  }

  async getDispatchStatus(
    params: DispatchStatusParams,
  ): Promise<readonly DispatchStatus[]> {
    const response = await this.client.postForm<
      APIResponse<readonly DispatchStatus[]>
    >("/api/message/sms/get-dispatch-status", {
      dispatch_id: params.dispatch_id,
      is_global: params.is_global ?? 0,
    });

    return response?.data ?? [];
  }

  async getLogs(smsId: string | number): Promise<SystemLogs> {
    return this.client.get<SystemLogs>(`/api/logs/sms/${smsId}`);
  }
}
