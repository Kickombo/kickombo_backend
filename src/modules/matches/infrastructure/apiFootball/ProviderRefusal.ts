import { t } from "@/messages";

/** API-Football answered, but with errors in the body: quota, key, plan or parameter problems */
export class ProviderRefusal extends Error {
  constructor(path: string, private reasons: Record<string, string> | unknown[]) {
    super(t("log.PROVIDER_FAILED", { status: JSON.stringify(Object.values(reasons)), path }));
    this.name = "ProviderRefusal";
  }

  /** The account's plan doesn't include what was asked for (e.g. the current season on the free plan) */
  get outsidePlan(): boolean {
    return "plan" in this.reasons;
  }
}
