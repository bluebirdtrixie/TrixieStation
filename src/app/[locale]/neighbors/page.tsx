import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { NeighborsDirectory } from "@/components/neighbors-directory";
import { routing } from "@/i18n/routing";
import neighbors from "../../../../data/neighbors.json";
import type { Neighbor } from "@/types/catalog";

const neighborRecords = neighbors as Omit<Neighbor, "category">[];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "home" });
  const title = t("categories.neighbors.title");
  const description = t("categories.neighbors.description");

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/neighbors`,
      languages: {
        en: "/en/neighbors",
        id: "/id/neighbors",
        ja: "/ja/neighbors",
      },
    },
    openGraph: {
      title,
      description,
      locale,
      type: "website",
    },
  };
}

export default async function NeighborsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ locale: requestedLocale }, queryParams] = await Promise.all([
    params,
    searchParams,
  ]);
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const locale = requestedLocale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "home" });
  const title = t("categories.neighbors.title");

  return (
    <main className="neighbors-page page-shell">
      <header className="neighbors-page-heading">
        <p className="eyebrow">{title}</p>
        <h1 className="section-title">{title}</h1>
        <p className="section-description">
          {t("categories.neighbors.description")}
        </p>
      </header>
      <NeighborsDirectory
        initialQuery={typeof queryParams.q === "string" ? queryParams.q : ""}
        neighbors={neighborRecords}
      />
    </main>
  );
}
