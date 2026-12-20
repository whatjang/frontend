"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { Suspense, useEffect, useRef } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

function PageViewTracker({ ready }: { ready: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const previousPage = useRef<string | null>(null);

  const query = searchParams.toString();
  const pagePath = query ? `${pathname}?${query}` : pathname;

  useEffect(() => {
    if (!ready || !window.gtag) return;
    if (previousPage.current === pagePath) return;

    previousPage.current = pagePath;

    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [ready, pagePath]);

  return null;
}

export default function GoogleAnalytics() {
  if (!GA_ID || !IS_PRODUCTION) return null;

  return (
    <>
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
        window.dataLayer = window.dataLayer || [];
        window.gtag = function() {
          window.dataLayer.push(arguments);
        };
        window.gtag("js", new Date());
        window.gtag("config", "${GA_ID}", {
          send_page_view: false
        });
      `}
      </Script>

      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />

      <Suspense fallback={null}>
        <PageViewTracker ready={true} />
      </Suspense>
    </>
  );
}
