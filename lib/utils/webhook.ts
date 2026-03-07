/**
 * Webhook Server - SMS callback handler
 */

import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
  type Server,
} from "http";
import type { CallbackData, CallbackHandler, WebhookConfig } from "../types";

export class WebhookServer {
  private readonly config: Required<Omit<WebhookConfig, "onCallback">> & {
    onCallback: CallbackHandler;
  };
  private server: Server | null = null;

  constructor(config: WebhookConfig) {
    this.config = {
      port: config.port ?? 3000,
      path: config.path ?? "/webhook",
      host: config.host ?? "0.0.0.0",
      onCallback: config.onCallback,
    };
  }

  start(): void {
    this.server = createServer((req, res) => this.handleRequest(req, res));
    this.server.listen(this.config.port, this.config.host, () => {
      console.log(
        `🎯 Webhook server: http://${this.config.host}:${this.config.port}${this.config.path}`,
      );
    });
  }

  stop(): void {
    this.server?.close(() => console.log("✅ Webhook server stopped"));
    this.server = null;
  }

  private async handleRequest(
    req: IncomingMessage,
    res: ServerResponse,
  ): Promise<void> {
    if (req.method !== "POST" || req.url !== this.config.path) {
      this.sendResponse(res, 404, { error: "Not found" });
      return;
    }

    try {
      const body = await this.parseBody(req);
      const data = this.parseData(body);

      if (!this.isValidCallback(data)) {
        this.sendResponse(res, 400, { error: "Invalid callback data" });
        return;
      }

      await this.config.onCallback(data as CallbackData);
      this.sendResponse(res, 200, { success: true });
    } catch (error) {
      console.error("Webhook error:", error);
      this.sendResponse(res, 500, { error: "Internal server error" });
    }
  }

  private parseBody(req: IncomingMessage): Promise<string> {
    return new Promise((resolve, reject) => {
      let body = "";
      req.on("data", (chunk) => (body += chunk.toString()));
      req.on("end", () => resolve(body));
      req.on("error", reject);
    });
  }

  private parseData(body: string): Record<string, unknown> {
    try {
      return JSON.parse(body) as Record<string, unknown>;
    } catch {
      const params = new URLSearchParams(body);
      return Object.fromEntries(params.entries());
    }
  }

  private isValidCallback(data: unknown): data is CallbackData {
    return (
      typeof data === "object" &&
      data !== null &&
      "request_id" in data &&
      "message_id" in data &&
      "phone_number" in data &&
      "status" in data
    );
  }

  private sendResponse(
    res: ServerResponse,
    status: number,
    data: unknown,
  ): void {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  }
}

export function createWebhookServer(config: WebhookConfig): WebhookServer {
  return new WebhookServer(config);
}
