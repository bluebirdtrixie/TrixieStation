import { Store } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

async function getMarketTranslations(locale: string) {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  return getTranslations({ locale, namespace: "marketPage" });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getMarketTranslations(locale);

  return {
    title: t("title"),
    description: t("comingSoonDescription"),
    alternates: {
      canonical: `/${locale}/market`,
      languages: {
        en: "/en/market",
        id: "/id/market",
        ja: "/ja/market",
      },
    },
  };
}

export default async function MarketPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getMarketTranslations(locale);

  return (
    <main className="market-page page-shell">
      <header className="market-page-header">
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </header>
      <section aria-labelledby="market-status-title" className="market-status-panel">
        <div aria-hidden="true" className="market-status-icon">
          <Store size={23} strokeWidth={1.7} />
        </div>
        <div className="market-status-copy">
          <span className="market-status-label">{t("comingSoon")}</span>
          <h2 id="market-status-title">{t("title")}</h2>
          <p>{t("comingSoonDescription")}</p>
        </div>
      </section>
    </main>
  );
}
