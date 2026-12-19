import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const sections = [
  "recipes",
  "animals",
  "items",
  "materials",
  "furniture",
  "neighbors",
  "tools",
  "codes",
  "my-planet",
] as const;

type Section = (typeof sections)[number];
type SectionLabel =
  | "recipes"
  | "animals"
  | "items"
  | "materials"
  | "furniture"
  | "neighbors"
  | "tools"
  | "codes"
  | "myPlanet";

const sectionLabels: Record<Section, SectionLabel> = {
  recipes: "recipes",
  animals: "animals",
  items: "items",
  materials: "materials",
  furniture: "furniture",
  neighbors: "neighbors",
  tools: "tools",
  codes: "codes",
  "my-planet": "myPlanet",
};

function isSection(value: string): value is Section {
  return sections.some((section) => section === value);
}

async function getValidPageContext(locale: string, path: string[]) {
  const sectionName = path[0] ?? "";
  if (!hasLocale(routing.locales, locale) || !isSection(sectionName)) {
    notFound();
  }
  setRequestLocale(locale);
  const section = sectionName;
  const tNavigation = await getTranslations({ locale, namespace: "navigation" });
  const tHome = await getTranslations({ locale, namespace: "home" });
  return { section, tNavigation, tHome };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; path: string[] }>;
}): Promise<Metadata> {
  const { locale, path } = await params;
  const { section, tNavigation, tHome } = await getValidPageContext(locale, path);
  const sectionName = tNavigation(sectionLabels[section]);
  const title = sectionName;
  const openGraphTitle = `${sectionName} — ${tNavigation("brand")}`;
  const localizedPath = `/${locale}/${path.join("/")}`;

  return {
    title,
    description: tHome("comingSoonDescription"),
    alternates: {
      canonical: localizedPath,
      languages: {
        en: `/en/${path.join("/")}`,
        id: `/id/${path.join("/")}`,
        ja: `/ja/${path.join("/")}`,
      },
    },
    openGraph: {
      title: openGraphTitle,
      description: tHome("comingSoonDescription"),
      locale,
      type: "website",
    },
  };
}

export default async function CatalogPlaceholderPage({
  params,
}: {
  params: Promise<{ locale: string; path: string[] }>;
}) {
  const { locale, path } = await params;
  const { section, tNavigation, tHome } = await getValidPageContext(locale, path);

  return (
    <main className="page-shell">
      <section className="coming-soon">
        <p className="eyebrow">{tNavigation(sectionLabels[section])}</p>
        <h1>{tHome("comingSoonTitle")}</h1>
        <p>{tHome("comingSoonDescription")}</p>
        <Link className="back-link" href="/">
          <ArrowLeft aria-hidden="true" size={15} />
          {tHome("backHome")}
        </Link>
      </section>
    </main>
  );
}
