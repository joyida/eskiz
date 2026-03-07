/**
 * Reports Service - Analytics and reporting operations
 */

import type { HTTPClient } from "../utils/http";
import type {
  ExportParams,
  MonthlyTotal,
  SMSCTotal,
  RangeTotalParams,
  DispatchTotalParams,
  YearTotalParams,
  DispatchStatus,
  APIResponse,
} from "../types";

export class ReportsService {
  constructor(private readonly client: HTTPClient) {}

  async export(params: ExportParams): Promise<unknown> {
    const status = params.status ?? "all";
    return this.client.postForm(`/api/message/export?status=${status}`, {
      year: params.year,
      month: params.month,
      start: params.start,
      end: params.end,
    });
  }

  async getMonthly(year: number): Promise<readonly MonthlyTotal[]> {
    const response = await this.client.get<{ data: readonly MonthlyTotal[] }>(
      `/api/report/total-by-month?year=${year}`,
    );
    return response?.data ?? [];
  }

  async getBySMSC(): Promise<readonly SMSCTotal[]> {
    const response = await this.client.post<{ data: readonly SMSCTotal[] }>(
      "/api/report/total-by-smsc",
    );
    return response?.data ?? [];
  }

  async getByRange(params: RangeTotalParams): Promise<unknown> {
    const query = params.status ? `?status=${params.status}` : "";
    return this.client.postForm(`/api/report/total-by-range${query}`, {
      start_date: params.start_date,
      to_date: params.to_date,
      is_ad: params.is_ad,
    });
  }

  async getByDispatch(params: DispatchTotalParams): Promise<unknown> {
    const query = params.status ? `?status=${params.status}` : "";
    return this.client.postForm(`/api/report/total-by-dispatch${query}`, {
      dispatch_id: params.dispatch_id,
      is_ad: params.is_ad,
    });
  }

  async getYearTotals(
    params: YearTotalParams,
  ): Promise<readonly DispatchStatus[]> {
    const response = await this.client.postForm<
      APIResponse<readonly DispatchStatus[]>
    >("/api/user/totals", {
      year: params.year,
      user_id: params.user_id,
    });
    return response?.data ?? [];
  }
}
