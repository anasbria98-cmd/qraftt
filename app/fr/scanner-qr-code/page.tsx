import { createScannerMetadata, ScannerLandingPage } from "@/components/seo/scanner-landing-page";

export const metadata = createScannerMetadata("fr");

export default function ScannerPage() {
  return <ScannerLandingPage locale="fr" />;
}
