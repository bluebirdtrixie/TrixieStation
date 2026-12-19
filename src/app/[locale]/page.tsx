import {
  Armchair,
  ArrowRight,
  BookOpenText,
  Bug,
  Gift,
  PackageOpen,
  Sparkles,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DataCard } from "@/components/data-card";
import { CopyCodeButton } from "@/components/copy-code-button";
import { RevealGrid } from "@/components/reveal-grid";
import { SearchBox } from "@/components/search-box";
import { Link } from "@/i18n/navigation";
import { getLocalizedText } from "@/lib/catalog";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import codes from "../../../data/codes.json";
import { atlasUpdates } from "@/data/updates";
import type { RewardCode } from "@/types/catalog";

const categoryCards = [
  { key: "recipes", href: "/recipes", icon: BookOpenText },
  { key: "animals", href: "/animals", icon: Bug },
  { key: "items", href: "/items", icon: PackageOpen },
  { key: "furniture", href: "/furniture", icon: Armchair },
  { key: "neighbors", href: "/neighbors", icon: Users },
] as const;

const rewardCodes = codes as RewardCode[];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const locale = requestedLocale;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: { absolute: t("title") },
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", id: "/id", ja: "/ja" },
    },
    openGraph: {
      title: t("openGraphTitle"),
      description: t("description"),
      locale,
      type: "website",
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) {
    notFound();
  }
  const locale = requestedLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "home" });
  const activeCode = rewardCodes.find((code) => code.status === "active");
  if (!activeCode) {
    throw new Error("The home page requires at least one active sample reward code.");
  }

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  });

  return (
    <main>
      <section className="hero page-shell">
        <div aria-hidden="true" className="hero-stars">
          <span className="hero-star hero-star-one" />
          <span className="hero-star hero-star-two" />
          <span className="hero-star hero-star-three" />
          <span className="hero-star hero-star-four" />
          <span className="hero-star hero-star-five" />
          <span className="hero-star hero-star-six" />
        </div>
        <div className="hero-content">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1>
            {t.rich("title", {
              finalPhrase: (chunks) => (
                <span className="hero-title-phrase">{chunks}</span>
              ),
            })}
          </h1>
          <p className="hero-copy">{t("description")}</p>
          <SearchBox />
        </div>
      </section>

      <section aria-labelledby="popular-title" className="home-section page-shell">
        <div className="section-header">
          <div>
            <h2 className="section-title" id="popular-title">
              {t("popularTitle")}
            </h2>
            <p className="section-description">{t("popularDescription")}</p>
          </div>
        </div>
        <RevealGrid className="category-grid">
          {categoryCards.map(({ key, href, icon }) => (
            <DataCard
              description={t(`categories.${key}.description`)}
              href={href}
              icon={icon}
              key={key}
              meta={t(`categories.${key}.count`)}
              title={t(`categories.${key}.title`)}
            />
          ))}
        </RevealGrid>
      </section>

      <div className="home-columns page-shell">
        <section aria-labelledby="codes-title" className="home-panel">
          <div className="panel-heading">
            <Gift aria-hidden="true" size={18} />
            <h2 id="codes-title">{t("codesTitle")}</h2>
          </div>
          <p className="panel-description">{t("codesDescription")}</p>
          <article className="reward-entry">
            <div className="reward-entry-heading">
              <h3>{t("codesFeatured")}</h3>
              <span className="sample-badge">{t("codesActive")}</span>
            </div>
            <p className="reward-description">
              {getLocalizedText(activeCode.description, locale)}
            </p>
            <div className="reward-code">
              <code>{activeCode.code}</code>
              <CopyCodeButton code={activeCode.code} />
            </div>
            <p className="redeem-hint">{t("redeemHint")}</p>
          </article>
          <Link className="panel-link" href="/codes">
            {t("viewAllCodes")}
            <ArrowRight aria-hidden="true" size={14} />
          </Link>
        </section>

        <section aria-labelledby="updates-title" className="home-panel">
          <div className="panel-heading">
            <Sparkles aria-hidden="true" size={18} />
            <h2 id="updates-title">{t("updatesTitle")}</h2>
          </div>
          <p className="panel-description">{t("updatesDescription")}</p>
          <div className="update-list">
            {atlasUpdates.map((update) => (
              <article className="update-row" key={update.date}>
                <div>
                  <h3 className="update-title">{getLocalizedText(update.title, locale)}</h3>
                  <p className="update-copy">
                    {getLocalizedText(update.description, locale)}
                  </p>
                </div>
                <time className="update-date" dateTime={update.date}>
                  {dateFormatter.format(new Date(`${update.date}T12:00:00Z`))}
                </time>
                <span className="update-tag">{t("updateBadge")}</span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
