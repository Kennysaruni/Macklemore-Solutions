export type AnalyticsEventName =
  | "product_view"
  | "solution_view"
  | "industry_view"
  | "cta_click"
  | "brochure_download"
  | "demo_form_start"
  | "demo_form_submit";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

interface AnalyticsWindow extends Window {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (
    command: "event",
    eventName: string,
    params?: Record<string, unknown>
  ) => void;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsParams = {}
): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      cleanParams[key] = value;
    }
  }

  const win = window as AnalyticsWindow;

  try {
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({ event: eventName, ...cleanParams });
    }
    if (typeof win.gtag === "function") {
      win.gtag("event", eventName, cleanParams);
    }
  } catch {
    // Non-blocking analytics failure
  }
}
