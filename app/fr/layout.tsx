import { LanguageProvider } from "@/components/i18n/language-provider";
import type { Messages } from "@/lib/i18n/locales";
import frenchMessages from "@/public/locales/fr.json";

// French routes render their interface text on the server so crawlers see French HTML.
export default function FrenchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <LanguageProvider initialLocale="fr" initialMessages={frenchMessages as Messages}>
      {/* React hoists this into <head>: it declares the page language to crawlers that read the raw HTML. */}
      <meta content="fr" httpEquiv="content-language" />
      <div lang="fr">{children}</div>
    </LanguageProvider>
  );
}
