import { CookingPot, Search } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const t = await getTranslations({ locale: requestedLocale, namespace: "recipesPage" });
  const path = `/${requestedLocale}/tools`;
  return {
    title: t("tools.title"),
    description: t("tools.description"),
    alternates: {
      canonical: path,
      languages: { en: "/en/tools", id: "/id/tools", ja: "/ja/tools" },
    },
  };
}

export default async function RecipeToolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  setRequestLocale(requestedLocale);
  const t = await getTranslations({ locale: requestedLocale, namespace: "recipesPage" });

  return (
    <main className="recipe-tools-page page-shell">
      <header className="recipe-tools-heading">
        <p className="recipe-page-kicker">{t("title")}</p>
        <h1>{t("tools.title")}</h1>
        <p>{t("tools.description")}</p>
      </header>
      <div className="recipe-tools-grid">
        <Link className="recipe-tool-card" href="/tools/batch-cooking">
          <CookingPot aria-hidden="true" size={20} />
          <span>
            <strong>{t("tools.batchTitle")}</strong>
            <span>{t("tools.batchDescription")}</span>
          </span>
        </Link>
        <Link className="recipe-tool-card" href="/tools/recipe-finder">
          <Search aria-hidden="true" size={20} />
          <span>
            <strong>{t("tools.finderTitle")}</strong>
            <span>{t("tools.finderDescription")}</span>
          </span>
        </Link>
      </div>
    </main>
  );
}
