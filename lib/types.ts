/**
 * Eskiz SMS API - Strong Type Definitions
 */

export type SMSStatus =
  | "DELIVERED"
  | "REJECTED"
  | "WAITING"
  | "ACCEPTED"
  | "EXPIRED"
  | "UNDELIV";
export type CallbackStatus = "DELIVRD" | "REJECTED" | "EXPIRED" | "UNDELIV";
export type UserRole = "user" | "admin";
export type UserStatus = "active" | "inactive";
export type TemplateStatus = "moderation" | "approved" | "rejected";
export type ReportStatus = "" | "delivered" | "rejected";
export type ExportStatus = "all" | "delivered" | "rejected";
export type LogLevel = "INFO" | "WARN" | "ERROR";

export interface EskizConfig {
  readonly email: string;
  readonly password: string;
  readonly baseURL?: string;
  readonly timeout?: number;
}

export interface AuthResponse {
  message: string;
  data: {
    token: string;
  };
  token_type: "bearer";
}

export interface UserInfo {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  is_vip: boolean;
  balance: number;
}

export interface SendSMSParams {
  mobile_phone: string;
  message: string;
  from?: string;
  callback_url?: string;
}

export interface SendSMSResponse {
  id: string;
  message: string;
  status: string;
}

export interface BatchSMSMessage {
  user_sms_id?: string;
  to: number;
  text: string;
}

export interface SendBatchParams {
  messages: readonly BatchSMSMessage[];
  from?: string;
  dispatch_id?: number;
}

export interface SendBatchResponse {
  id: string;
  message: string;
  status: readonly string[];
}

export interface SendGlobalParams {
  mobile_phone: string;
  message: string;
  country_code: string;
  callback_url?: string;
  unicode?: 0 | 1;
}

export interface NormalizeResult {
  special_characters: readonly SpecialCharacter[];
  recommendations: readonly Recommendation[];
  message: string;
}

export interface SpecialCharacter {
  position: number;
  code: string;
  char: string;
}

export interface Recommendation {
  from: string;
  to: string;
}

export interface CheckResult {
  user_id: number;
  info: readonly SMSCInfo[];
  forbidden: boolean;
  keywords: string | null;
  can_send: boolean;
  bytes_count: number;
  chars_count: number;
  parts_count: number;
}

export interface SMSCInfo {
  smsc: number;
  is_ad: boolean;
  price: number;
  is_error: boolean;
  error: string;
}

export interface MessageStatus {
  id: number;
  user_id: number;
  country_id: number | null;
  connection_id: number;
  smsc_id: number;
  dispatch_id: number | null;
  user_sms_id: string | null;
  request_id: string;
  price: number;
  total_price: number;
  is_ad: boolean;
  nick: string;
  to: string;
  message: string;
  encoding: number;
  parts_count: number;
  parts: Record<string, unknown>;
  status: SMSStatus;
  smsc_data: Record<string, unknown>;
  sent_at: string;
  submit_sm_resp_at: string;
  delivery_sm_at: string;
  created_at: string;
  updated_at: string;
}

export interface ListMessagesParams {
  start_date?: string;
  end_date?: string;
  page_size?: number;
  count?: 0 | 1;
}

export interface PaginatedMessages<T = MessageItem> {
  current_page: number;
  path: string;
  prev_page_url: string | null;
  first_page_url: string;
  last_page_url: string;
  next_page_url: string | null;
  per_page: number;
  last_page: number;
  from: number;
  to: number;
  total: number;
  result: readonly T[];
  links: readonly PaginationLink[];
}

export interface MessageItem {
  id: number;
  user_id: number;
  country_id: number | null;
  connection_id: number;
  smsc_id: number;
  dispatch_id: number | null;
  user_sms_id: string;
  request_id: string;
  price: number;
  is_ad: boolean;
  nick: string;
  to: string;
  message: string;
  encoding: number;
  parts_count: number;
  parts: Record<string, unknown>;
  status: string;
  smsc_data: Record<string, unknown>;
  sent_at: string;
  submit_sm_resp_at: string;
  delivery_sm_at: string;
  created_at: string;
  updated_at: string;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface ListByDispatchParams {
  dispatch_id: number;
  count?: 0 | 1;
}

export interface DispatchStatusParams {
  dispatch_id: number;
  is_global?: 0 | 1;
}

export interface DispatchStatus {
  status: string;
  total: number;
}

export interface Template {
  id: number;
  template: string;
  original_text: string;
  status: TemplateStatus;
}

export interface ExportParams {
  year: number;
  month: number;
  start?: string;
  end?: string;
  status?: ExportStatus;
}

export interface MonthlyTotal {
  year: number;
  month: number;
  ad_parts: number;
  ad_spent: number;
  parts: number;
  spent: number;
  total_parts: number;
  total_spent: number;
}

export interface SMSCTotal extends MonthlyTotal {
  smsc_id: number;
}

export interface RangeTotalParams {
  start_date: string;
  to_date: string;
  is_ad?: "" | "0" | "1";
  status?: ReportStatus;
}

export interface DispatchTotalParams {
  dispatch_id: number;
  is_ad?: "" | "0" | "1";
  status?: ReportStatus;
}

export interface YearTotalParams {
  year: number;
  user_id?: number;
}

export interface SystemLogs {
  messages: readonly LogMessage[];
  messages_count: number;
}

export interface LogMessage {
  ip: string;
  from?: string;
  to?: string;
  dispatch_id?: string;
  user_sms_id?: string;
  timestamp: string;
  message: string;
  full_message: string;
  level_name: LogLevel;
}

export interface CallbackData {
  request_id: string;
  message_id: string;
  user_sms_id?: string;
  country: string;
  phone_number: string;
  sms_count: string;
  status: CallbackStatus;
  status_date: string;
}

export type CallbackHandler = (data: CallbackData) => void | Promise<void>;

export interface WebhookConfig {
  port?: number;
  path?: string;
  host?: string;
  onCallback: CallbackHandler;
}

export interface APIResponse<T> {
  status?: "success" | "error";
  data?: T;
  message?: string;
  id?: unknown;
}

export interface SuccessResponse<T> {
  success: boolean;
  result: T;
}

export interface HTTPClientConfig {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export interface RequestConfig {
  headers?: Record<string, string>;
  signal?: AbortSignal;
}
