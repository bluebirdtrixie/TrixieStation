import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CopyCodeButton } from "@/components/copy-code-button";
import { routing } from "@/i18n/routing";
import { getLocalizedText } from "@/lib/catalog";
import codes from "../../../../data/codes.json";
import type { RewardCode } from "@/types/catalog";

const rewardCodes = codes as RewardCode[];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "codesPage" });
  return {
    title: { absolute: t("title") },
    description: t("description"),
    alternates: {
      canonical: `/${locale}/codes`,
      languages: { en: "/en/codes", id: "/id/codes", ja: "/ja/codes" },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale,
      type: "website",
    },
  };
}

export default async function CodesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const locale = requestedLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "codesPage" });
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  return (
    <main className="codes-page page-shell">
      <header className="codes-page-heading">
        <p className="eyebrow">{t("title")}</p>
        <h1 className="section-title">{t("title")}</h1>
        <p className="section-description">{t("description")}</p>
      </header>

      <div className="code-grid">
        {rewardCodes.map((entry) => (
          <article className="code-card" key={entry.id}>
            <div className="code-card-heading">
              <h2 className="code-card-value">{entry.code}</h2>
              <span className={`code-status code-status-${entry.status}`}>
                {t(entry.status)}
              </span>
            </div>
            <p className="code-reward">
              {getLocalizedText(entry.description, locale)}
            </p>
            <p className="code-expiry">
              {entry.endsAt
                ? t("expiresOn", {
                    date: dateFormatter.format(
                      new Date(`${entry.endsAt}T12:00:00Z`),
                    ),
                  })
                : t("noExpiry")}
            </p>
            <CopyCodeButton code={entry.code} />
          </article>
        ))}
      </div>

      <section aria-labelledby="redeem-title" className="redeem-panel">
        <h2 id="redeem-title">{t("howToRedeem")}</h2>
        <p>{t("redeemSteps")}</p>
      </section>
      <p className="code-community-note">{t("communityNote")}</p>
    </main>
  );
}
