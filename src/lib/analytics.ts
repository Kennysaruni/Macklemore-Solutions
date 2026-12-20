export type AnalyticsEventName =
  | 'product_view'
  | 'cta_click'
  | 'demo_submit'
  | 'search_select'
  | 'nav_click';

export type AnalyticsPayload = Record<string, string | boolean | number | undefined>;

/**
 * Lightweight analytics dispatcher forwarding events to window.dataLayer when present
 * and logging in development mode.
 */
export function trackEvent(event: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  const cleanPayload: Record<string, string | boolean | number> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined) {
      cleanPayload[key] = value;
    }
  }

  const win = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event,
      ...cleanPayload,
      timestamp: new Date().toISOString(),
    });
  }

  if (import.meta.env.DEV) {
    console.debug(`[Analytics] ${event}`, cleanPayload);
  }
}
