import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { RecipeListing } from "@/components/recipes/recipe-listing";
import { routing } from "@/i18n/routing";
import { createRecipeSearchIndex } from "@/lib/recipe-domain";
import { recipes } from "@/lib/recipes";
import type { RecipeItem } from "@/types/catalog";
import itemsData from "../../../../data/items.json";

const items: RecipeItem[] = itemsData;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();

  const locale = requestedLocale;
  const t = await getTranslations({ locale, namespace: "recipesPage" });
  const path = `/${locale}/recipes`;
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: path,
      languages: {
        en: "/en/recipes",
        id: "/id/recipes",
        ja: "/ja/recipes",
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      locale,
      type: "website",
    },
  };
}

export default async function RecipesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const locale = requestedLocale;
  setRequestLocale(locale);

  return (
    <RecipeListing
      items={items}
      locale={locale}
      recipes={recipes}
      searchIndex={createRecipeSearchIndex(recipes, items)}
    />
  );
}
