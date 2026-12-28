import { createScannerMetadata, ScannerLandingPage } from "@/components/seo/scanner-landing-page";

export const metadata = createScannerMetadata("ar");

export default function ScannerPage() {
  return <ScannerLandingPage locale="ar" />;
}
