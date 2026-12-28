"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { languages, languageStorageKey } from "@/lib/i18n/locales";
import { languagePaths, type PageLocale } from "@/lib/seo/localized-pages";
import { useLanguage } from "./language-provider";

const indexableLocales: readonly PageLocale[] = ["en", "fr", "ar"];

function rememberLanguage(locale: PageLocale) {
  try { window.localStorage.setItem(languageStorageKey, locale); } catch { /* The link still works without storage. */ }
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
