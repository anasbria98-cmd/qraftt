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

  // Mount the inline slot before the consent-gated script discovers containers.
  // An empty slot makes no third-party requests and occupies no space.
  // TinyAdz requires this exact vendor attribute, not a data-* alias.
  /* eslint-disable react/no-unknown-property */
  return pathname === "/qr-code-generator" && !searchParams.has("saved")
    ? <div ta-ad-container="" />
    : null;
  /* eslint-enable react/no-unknown-property */
}
