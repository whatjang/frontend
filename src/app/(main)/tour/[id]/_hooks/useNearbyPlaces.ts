"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

import { trackEvent } from "@/src/lib/analytics/analytics";
import { getNearbyPlaces } from "@/src/lib/api/market/nearby";
import type { NearbyPlaceCategory } from "@/src/types/tour/nearbyTour";

export function useNearbyPlaces(
  marketId: number,
  category: NearbyPlaceCategory
) {
  const trackedQuery = useRef<string | null>(null);

  const query = useQuery({
    queryKey: ["nearby-places", marketId, category],

    queryFn: async () => {
      const response = await getNearbyPlaces(marketId, {
        category,
      });

      return response.result;
    },

    enabled: marketId > 0,
  });

  useEffect(() => {
    if (!query.isSuccess) return;

    const queryKey = `${marketId}-${category}`;

    if (trackedQuery.current === queryKey) return;

    trackedQuery.current = queryKey;

    trackEvent("nearby_places_view", {
      market_id: marketId,
      category,
    });
  }, [query.isSuccess, marketId, category]);

  return query;
}
