"use client";

import { InfoIcon } from "lucide-react";
import { useEffect, useRef } from "react";

import Spinner from "@/src/components/common/Spinner";
import { useWeeklyCuration } from "@/src/hooks/curation/useWeeklyCuration";
import { trackEvent } from "@/src/lib/analytics/analytics";

import TrendInsightCard from "./TrendInsightCard";
import TrendMarketList from "./TrendMarketList";

interface TrendContentProps {
  initialKeywordId?: string;
}

export default function TrendContent({ initialKeywordId }: TrendContentProps) {
  const { data, isPending, error } = useWeeklyCuration();
  const hasTracked = useRef(false);

  useEffect(() => {
    if (!data || hasTracked.current) return;

    hasTracked.current = true;
    trackEvent("trend_view");
  }, [data]);

  if (isPending) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error || !data) {
    return (
      <p className="text-deep-gray py-10 text-center text-sm">
        트렌드 정보를 불러올 수 없습니다.
      </p>
    );
  }

  const trends = [...data.trends].sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-5">
      {trends.length > 0 && (
        <TrendInsightCard
          trends={trends}
          generatedAt={data.generated_at}
          initialKeywordId={initialKeywordId}
        />
      )}

      <aside className="border-green/30 border-l-green bg-light-green flex gap-2.5 rounded-r-lg border border-l-2 px-3 py-3">
        <InfoIcon
          className="text-green mt-0.5 h-3.5 w-3.5 shrink-0"
          aria-hidden="true"
        />

        <p className="text-green text-xs font-medium">
          강원도의 트렌드 큐레이션은 <strong>실시간 검색 데이터</strong>와{" "}
          <strong>소셜 미디어 방문자 리뷰 데이터</strong>를 다각적으로 분석하여
          도출됩니다.
        </p>
      </aside>

      <TrendMarketList trends={trends} />
    </div>
  );
}
