"use client";

import { useMutation } from "@tanstack/react-query";

import { trackEvent } from "@/src/lib/analytics/analytics";
import { getNearbyPlaceDirections } from "@/src/lib/api/market/nearby";
import type { GetNearbyPlaceDirectionsParams } from "@/src/types/tour";

interface UseNearbyPlaceDirectionsParams {
  marketId: number;
  placeId: string;
}

export function useNearbyPlaceDirections({
  marketId,
  placeId,
}: UseNearbyPlaceDirectionsParams) {
  return useMutation({
    mutationFn: async (params: GetNearbyPlaceDirectionsParams) => {
      const response = await getNearbyPlaceDirections(
        marketId,
        placeId,
        params
      );

      return response.result;
    },

    onSuccess: () => {
      trackEvent("nearby_place_directions", {
        market_id: marketId,
        place_id: placeId,
      });
    },
  });
}
