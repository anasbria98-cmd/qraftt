import { createScannerMetadata, ScannerLandingPage } from "@/components/seo/scanner-landing-page";

export const metadata = createScannerMetadata("en");

export default function ScannerPage() {
  return <ScannerLandingPage locale="en" />;
}
