"use client";

import { useEffect, useRef } from "react";

import { trackEvent } from "@/src/lib/analytics/analytics";

import useReportDetail from "../_hooks/useReportDetail";
import { ReportCard } from "./ReportCard";
import { ReportInteractionSection } from "./ReportInteractionSection";

interface ReportDetailContentProps {
  reportId: number;
}

export function ReportDetailContent({ reportId }: ReportDetailContentProps) {
  const { data: report, isLoading, isError } = useReportDetail(reportId);
  const trackedReportId = useRef<number | null>(null);

  useEffect(() => {
    if (!report) return;
    if (trackedReportId.current === report.report_id) return;

    trackedReportId.current = report.report_id;

    trackEvent("report_view", {
      report_id: report.report_id,
    });
  }, [report]);

  if (isLoading) {
    return (
      <div className="text-deep-gray py-10 text-center text-xs">
        제보를 불러오는 중입니다.
      </div>
    );
  }

  if (isError || !report) {
    return (
      <div className="text-deep-gray py-10 text-center text-xs">
        제보를 불러오지 못했습니다.
      </div>
    );
  }

  return (
    <main className="flex flex-col gap-6">
      <ReportCard report={report} />

      <ReportInteractionSection
        reportId={report.report_id}
        helpfulCount={report.helpful_count}
        commentCount={report.comment_count}
        incorrectCount={report.incorrect_count}
        myReaction={report.my_reaction}
        comments={report.comments}
      />
    </main>
  );
}
