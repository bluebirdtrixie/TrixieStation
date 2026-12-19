import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { RecipeFinder } from "@/components/recipes/recipe-finder";
import { routing } from "@/i18n/routing";
import { recipes } from "@/lib/recipes";
import type { RecipeItem } from "@/types/catalog";
import itemsData from "../../../../../data/items.json";

const items: RecipeItem[] = itemsData;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const t = await getTranslations({ locale: requestedLocale, namespace: "recipesPage" });
  const path = `/${requestedLocale}/tools/recipe-finder`;
  return {
    title: t("finder.title"),
    description: t("finder.description"),
    alternates: {
      canonical: path,
      languages: {
        en: "/en/tools/recipe-finder",
        id: "/id/tools/recipe-finder",
        ja: "/ja/tools/recipe-finder",
      },
    },
  };
}

export default async function RecipeFinderPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  setRequestLocale(requestedLocale);
  return <RecipeFinder items={items} locale={requestedLocale} recipes={recipes} />;
}
