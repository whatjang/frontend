const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type AnalyticsParams = Record<string, string | number | boolean>;

export function trackEvent(eventName: string, params?: AnalyticsParams) {
  if (process.env.NODE_ENV !== "production") return;
  if (!GA_ID || typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;

  window.gtag("event", eventName, params);
}
