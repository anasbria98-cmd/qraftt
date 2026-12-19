import { LanguageProvider } from "@/components/i18n/language-provider";
import type { Messages } from "@/lib/i18n/locales";
import arabicMessages from "@/public/locales/ar.json";

// Arabic routes render their interface text and right-to-left direction on the server.
export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <LanguageProvider initialLocale="ar" initialMessages={arabicMessages as Messages}>
      <div dir="rtl" lang="ar">
        {children}
      </div>
    </LanguageProvider>
  );
}
