import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { BatchPlannerPage } from "@/components/recipes/batch-planner";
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
  const path = `/${requestedLocale}/tools/batch-cooking`;
  return {
    title: t("tools.batchTitle"),
    description: t("tools.batchDescription"),
    alternates: {
      canonical: path,
      languages: {
        en: "/en/tools/batch-cooking",
        id: "/id/tools/batch-cooking",
        ja: "/ja/tools/batch-cooking",
      },
    },
  };
}

export default async function BatchCookingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  setRequestLocale(requestedLocale);
  return <BatchPlannerPage items={items} locale={requestedLocale} recipes={recipes} />;
}
