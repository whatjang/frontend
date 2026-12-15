"use client";

import { useState } from "react";

import { trackEvent } from "@/src/lib/analytics/analytics";
import { completeOnboarding } from "@/src/lib/api/member";

import { TERMS } from "../_data/terms";
import { useSignupForm } from "../_providers/SignupFormProvider";

export default function useCompleteOnboarding() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { checkedTerms } = useSignupForm();

  const submitOnboarding = async (nickname: string) => {
    const consents = TERMS.filter((term) => checkedTerms[term.id]).map(
      (term) => term.consent
    );

    try {
      setIsSubmitting(true);

      const response = await completeOnboarding({
        nickname: nickname.trim(),
        consents,
      });

      trackEvent("signup_complete", {
        method: "kakao",
      });

      return response;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    submitOnboarding,
    isSubmitting,
  };
}
