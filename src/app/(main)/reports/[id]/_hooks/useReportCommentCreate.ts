"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { trackEvent } from "@/src/lib/analytics/analytics";
import { createReportComment } from "@/src/lib/api/report/comment";
import type { CreateReportCommentRequest } from "@/src/types/report";

export default function useReportCommentCreate(reportId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CreateReportCommentRequest) =>
      createReportComment(reportId, request),

    onSuccess: () => {
      trackEvent("report_comment_create", {
        report_id: reportId,
      });

      queryClient.invalidateQueries({
        queryKey: ["report", "detail", reportId],
      });

      queryClient.invalidateQueries({
        queryKey: ["report", "feed"],
      });
    },
  });
}
