/**
 * Eskiz SMS - Zero-dependency Node.js/Bun SDK
 */

export { EskizSMS } from "./EskizSMS";
export { WebhookServer, createWebhookServer } from "./utils/webhook";

export type {
  // Config
  EskizConfig,

  // Auth
  AuthResponse,
  UserInfo,

  // SMS
  SendSMSParams,
  SendSMSResponse,
  BatchSMSMessage,
  SendBatchParams,
  SendBatchResponse,
  SendGlobalParams,
  NormalizeResult,
  SpecialCharacter,
  Recommendation,
  CheckResult,
  SMSCInfo,

  // Messages
  MessageStatus,
  ListMessagesParams,
  PaginatedMessages,
  MessageItem,
  PaginationLink,
  ListByDispatchParams,
  DispatchStatusParams,
  DispatchStatus,

  // Templates
  Template,

  // Reports
  ExportParams,
  MonthlyTotal,
  SMSCTotal,
  RangeTotalParams,
  DispatchTotalParams,
  YearTotalParams,

  // Logs
  SystemLogs,
  LogMessage,

  // Webhook
  CallbackData,
  CallbackHandler,
  WebhookConfig,

  // API
  APIResponse,
  SuccessResponse,

  // Types
  SMSStatus,
  CallbackStatus,
  UserRole,
  UserStatus,
  TemplateStatus,
  ReportStatus,
  ExportStatus,
  LogLevel,
} from "./types";
