"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languages, languageStorageKey } from "@/lib/i18n/locales";
import { languagePaths, scannerPaths, translatedLocales, type PageLocale } from "@/lib/seo/localized-pages";
import { useLanguage } from "./language-provider";

const indexableLocales: readonly PageLocale[] = ["en", "fr", "ar"];

function rememberLanguage(locale: PageLocale) {
  try { window.localStorage.setItem(languageStorageKey, locale); } catch { /* The link still works without storage. */ }
}

const scannerLabels: Record<PageLocale, string> = {
  ar: "مسح رمز QR من صورة",
  en: "Scan QR from image",
  fr: "Scanner un QR code",
};

/** Links to the image scanner in the language of the current page. */
export function ScannerLink() {
  const first = usePathname()?.split("/")[1];
  const locale = translatedLocales.find((item) => item === first) ?? "en";
  return <Link href={scannerPaths[locale]} lang={locale}>{scannerLabels[locale]}</Link>;
}

/** Server-rendered links between the English, French and Arabic pages, so crawlers can follow them. */
export function LanguageLinks() {
  const { t } = useLanguage();
  const paths = languagePaths(usePathname() ?? "/");
  return (
    <div className="footer-link-group" role="group" aria-label={t("Language")}>
      {indexableLocales.map((locale) => (
        <Link href={paths[locale]} hrefLang={locale} key={locale} lang={locale} onClick={() => rememberLanguage(locale)}>
          {languages.find((language) => language.code === locale)?.native}
        </Link>
      ))}
    </div>
  );
}
