"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { trackEvent } from "@/src/lib/analytics/analytics";
import {
  addReportBookmark,
  removeReportBookmark,
} from "@/src/lib/api/report/bookmark";
import type { ReportDetailResult } from "@/src/types/report";

interface ToggleBookmarkParams {
  reportId: number;
  bookmarked: boolean;
}

export function useReportBookmark() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ reportId, bookmarked }: ToggleBookmarkParams) =>
      bookmarked ? removeReportBookmark(reportId) : addReportBookmark(reportId),

    onSuccess: (response, { reportId }) => {
      const isBookmarked = response.result.bookmarked;

      trackEvent(
        isBookmarked ? "report_bookmark_add" : "report_bookmark_remove",
        {
          report_id: reportId,
        }
      );

      queryClient.setQueryData<ReportDetailResult>(
        ["report", "detail", reportId],
        (report) =>
          report
            ? {
                ...report,
                bookmarked: isBookmarked,
              }
            : report
      );

      queryClient.invalidateQueries({
        queryKey: ["report", "feed"],
      });

      queryClient.invalidateQueries({
        queryKey: ["report", "me", "bookmarks"],
      });
    },
  });
}
