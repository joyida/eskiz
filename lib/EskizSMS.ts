/**
 * EskizSMS Client - Zero-dependency, Namespaced Architecture
 *
 * @example
 * ```typescript
 * const client = new EskizSMS({ email: '...', password: '...' });
 *
 * // Namespaced API
 * await client.auth.login();
 * await client.sms.send({ mobile_phone: '...', message: '...' });
 * await client.messages.list();
 * await client.user.getBalance();
 * await client.reports.getMonthly(2024);
 * ```
 */

import { HTTPClient } from "./utils/http";
import { AuthService } from "./services/auth";
import { SMSService } from "./services/sms";
import { MessagesService } from "./services/messages";
import { UserService } from "./services/user";
import { ReportsService } from "./services/reports";

import type { EskizConfig } from "./types";

export class EskizSMS {
  private readonly httpClient: HTTPClient;
  private token: string | null = null;
  private tokenExpiresAt: number = 0;

  // Namespaced services
  public readonly auth: AuthService;
  public readonly sms: SMSService;
  public readonly messages: MessagesService;
  public readonly user: UserService;
  public readonly reports: ReportsService;

  constructor(config: EskizConfig) {
    // Initialize HTTP client
    this.httpClient = new HTTPClient({
      baseURL: config.baseURL ?? "https://notify.eskiz.uz",
      timeout: config.timeout ?? 30000,
    });

    // Initialize services
    this.auth = new AuthService(this.httpClient, {
      email: config.email,
      password: config.password,
    });

    this.sms = new SMSService(this.httpClient);
    this.messages = new MessagesService(this.httpClient);
    this.user = new UserService(this.httpClient);
    this.reports = new ReportsService(this.httpClient);

    // Wrap services with auto-authentication
    this.wrapWithAuth();
  }

  // ==================== TOKEN MANAGEMENT ====================

  setToken(token: string, expiresAt?: number): void {
    this.token = token;
    this.httpClient.setHeader("Authorization", `Bearer ${token}`);
    this.tokenExpiresAt = expiresAt ?? Date.now() + 24 * 60 * 60 * 1000;
  }

  getToken(): string | null {
    return this.token;
  }

  isTokenExpired(): boolean {
    if (!this.token) return true;
    return Date.now() >= this.tokenExpiresAt - 5 * 60 * 1000;
  }

  clearToken(): void {
    this.token = null;
    this.tokenExpiresAt = 0;
    this.httpClient.removeHeader("Authorization");
  }

  // ==================== PRIVATE ====================

  private async ensureAuthenticated(): Promise<void> {
    if (!this.token || this.isTokenExpired()) {
      const newToken = await this.auth.login();
      this.setToken(newToken);
    }
  }

  private wrapWithAuth(): void {
    // Wrap SMS service methods
    const originalSMSSend = this.sms.send.bind(this.sms);
    const originalSMSSendBatch = this.sms.sendBatch.bind(this.sms);
    const originalSMSSendGlobal = this.sms.sendGlobal.bind(this.sms);
    const originalSMSCheck = this.sms.check.bind(this.sms);

    this.sms.send = async (params) => {
      await this.ensureAuthenticated();
      return originalSMSSend(params);
    };

    this.sms.sendBatch = async (params) => {
      await this.ensureAuthenticated();
      return originalSMSSendBatch(params);
    };

    this.sms.sendGlobal = async (params) => {
      await this.ensureAuthenticated();
      return originalSMSSendGlobal(params);
    };

    this.sms.check = async (message) => {
      await this.ensureAuthenticated();
      return originalSMSCheck(message);
    };

    // Wrap Messages service
    const originalMessagesGetStatus = this.messages.getStatus.bind(
      this.messages,
    );
    const originalMessagesList = this.messages.list.bind(this.messages);
    const originalMessagesListByDispatch = this.messages.listByDispatch.bind(
      this.messages,
    );
    const originalMessagesGetDispatchStatus =
      this.messages.getDispatchStatus.bind(this.messages);
    const originalMessagesGetLogs = this.messages.getLogs.bind(this.messages);

    this.messages.getStatus = async (id) => {
      await this.ensureAuthenticated();
      return originalMessagesGetStatus(id);
    };

    this.messages.list = async (params) => {
      await this.ensureAuthenticated();
      return originalMessagesList(params);
    };

    this.messages.listByDispatch = async (params) => {
      await this.ensureAuthenticated();
      return originalMessagesListByDispatch(params);
    };

    this.messages.getDispatchStatus = async (params) => {
      await this.ensureAuthenticated();
      return originalMessagesGetDispatchStatus(params);
    };

    this.messages.getLogs = async (smsId) => {
      await this.ensureAuthenticated();
      return originalMessagesGetLogs(smsId);
    };

    // Wrap User service
    const originalUserGetBalance = this.user.getBalance.bind(this.user);
    const originalUserGetNicknames = this.user.getNicknames.bind(this.user);
    const originalUserGetTemplates = this.user.getTemplates.bind(this.user);
    const originalUserCreateTemplate = this.user.createTemplate.bind(this.user);

    this.user.getBalance = async () => {
      await this.ensureAuthenticated();
      return originalUserGetBalance();
    };

    this.user.getNicknames = async () => {
      await this.ensureAuthenticated();
      return originalUserGetNicknames();
    };

    this.user.getTemplates = async () => {
      await this.ensureAuthenticated();
      return originalUserGetTemplates();
    };

    this.user.createTemplate = async (template) => {
      await this.ensureAuthenticated();
      return originalUserCreateTemplate(template);
    };

    // Wrap Auth service (only refresh and getUser need auth)
    const originalAuthRefresh = this.auth.refresh.bind(this.auth);
    const originalAuthGetUser = this.auth.getUser.bind(this.auth);

    this.auth.refresh = async () => {
      await this.ensureAuthenticated();
      return originalAuthRefresh();
    };

    this.auth.getUser = async () => {
      await this.ensureAuthenticated();
      return originalAuthGetUser();
    };

    // Wrap Reports service
    const originalReportsExport = this.reports.export.bind(this.reports);
    const originalReportsGetMonthly = this.reports.getMonthly.bind(
      this.reports,
    );
    const originalReportsGetBySMSC = this.reports.getBySMSC.bind(this.reports);
    const originalReportsGetByRange = this.reports.getByRange.bind(
      this.reports,
    );
    const originalReportsGetByDispatch = this.reports.getByDispatch.bind(
      this.reports,
    );
    const originalReportsGetYearTotals = this.reports.getYearTotals.bind(
      this.reports,
    );

    this.reports.export = async (params) => {
      await this.ensureAuthenticated();
      return originalReportsExport(params);
    };

    this.reports.getMonthly = async (year) => {
      await this.ensureAuthenticated();
      return originalReportsGetMonthly(year);
    };

    this.reports.getBySMSC = async () => {
      await this.ensureAuthenticated();
      return originalReportsGetBySMSC();
    };

    this.reports.getByRange = async (params) => {
      await this.ensureAuthenticated();
      return originalReportsGetByRange(params);
    };

    this.reports.getByDispatch = async (params) => {
      await this.ensureAuthenticated();
      return originalReportsGetByDispatch(params);
    };

    this.reports.getYearTotals = async (params) => {
      await this.ensureAuthenticated();
      return originalReportsGetYearTotals(params);
    };
  }
}
