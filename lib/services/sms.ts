/**
 * SMS Service - SMS sending and validation operations
 */

import type { HTTPClient } from "../utils/http";
import type {
  SendSMSParams,
  SendSMSResponse,
  SendBatchParams,
  SendBatchResponse,
  SendGlobalParams,
  NormalizeResult,
  CheckResult,
  APIResponse,
} from "../types";

export class SMSService {
  constructor(private readonly client: HTTPClient) {}

  async send(params: SendSMSParams): Promise<SendSMSResponse> {
    return this.client.postForm<SendSMSResponse>("/api/message/sms/send", {
      mobile_phone: params.mobile_phone,
      message: params.message,
      from: params.from,
      callback_url: params.callback_url,
    });
  }

  async sendBatch(params: SendBatchParams): Promise<SendBatchResponse> {
    return this.client.post<SendBatchResponse>("/api/message/sms/send-batch", {
      messages: params.messages,
      from: params.from,
      dispatch_id: params.dispatch_id,
    });
  }

  async sendGlobal(params: SendGlobalParams): Promise<SendSMSResponse> {
    return this.client.postForm<SendSMSResponse>(
      "/api/message/sms/send-global",
      {
        mobile_phone: params.mobile_phone,
        message: params.message,
        country_code: params.country_code,
        callback_url: params.callback_url,
        unicode: params.unicode,
      },
    );
  }

  async normalize(message: string): Promise<NormalizeResult> {
    return this.client.postForm<NormalizeResult>(
      "/api/message/sms/normalizer",
      { message },
    );
  }

  async check(message: string): Promise<CheckResult> {
    const response = await this.client.post<APIResponse<CheckResult>>(
      "/api/message/sms/check",
      { message },
    );

    if (!response?.data) {
      throw new Error("Failed to check SMS");
    }

    return response.data;
  }
}
