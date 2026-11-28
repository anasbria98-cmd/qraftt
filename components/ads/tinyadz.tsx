"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { CONSENT_STORAGE_KEY, useConsent } from "@/components/privacy/consent-provider";
import { mountTinyAdz, tinyAdzAllowed } from "@/lib/ads/tinyadz";

export function TinyAdz() {
  const { optionalServicesAllowed } = useConsent();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const allowed = tinyAdzAllowed(pathname, optionalServicesAllowed, searchParams.has("saved"));

  useEffect(() => {
    if (!allowed) return;
    return mountTinyAdz(document, () => window.location.reload(), CONSENT_STORAGE_KEY);
  }, [allowed]);

  return null;
}
