import { t } from "@/messages";
import { AfEnvelope } from "./types";

export type Fetch = (url: string, init: { headers: Record<string, string> }) => Promise<{ ok: boolean; status: number; json(): Promise<unknown> }>;

/** Calls API-Football with the account key; any error in the reply becomes a thrown error */
export class ApiFootballClient {
  constructor(private key: string, private baseUrl: string, private fetcher: Fetch = fetch) {}

  async get<T>(path: string, params: Record<string, string | number>): Promise<T[]> {
    const query = new URLSearchParams(Object.entries(params).map(([k, v]): [string, string] => [k, String(v)]));
    const response = await this.fetcher(`${this.baseUrl}${path}?${query}`, { headers: { "x-apisports-key": this.key } });
    if (!response.ok) throw new Error(t("log.PROVIDER_FAILED", { status: response.status, path }));

    const body = (await response.json()) as AfEnvelope<T>;
    const errors = Array.isArray(body.errors) ? body.errors : Object.values(body.errors ?? {});
    // API-Football reports quota and key problems in the body, with HTTP 200
    if (errors.length) throw new Error(t("log.PROVIDER_FAILED", { status: JSON.stringify(errors), path }));
    return body.response ?? [];
  }
}
