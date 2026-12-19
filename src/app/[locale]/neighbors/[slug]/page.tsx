import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { NeighborProfile } from "@/components/neighbor-profile";
import { getDaysUntilBirthday } from "@/lib/neighbor-profile";
import { getLocalizedText } from "@/lib/catalog";
import { getRecipesLovedByNeighbor } from "@/lib/recipe-domain";
import { recipes } from "@/lib/recipes";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { Locale, LocalizedText, Neighbor } from "@/types/catalog";
import neighborData from "../../../../../data/neighbors.json";
import itemData from "../../../../../data/items.json";

type NeighborRecord = Omit<Neighbor, "category">;

interface NeighborProfileItem {
  id: string;
  name: LocalizedText;
}

const neighbors = neighborData as NeighborRecord[];
const itemsById = new Map(
  (itemData as NeighborProfileItem[]).map((item) => [item.id, item]),
);

export const revalidate = 3600;

export function generateStaticParams() {
  return neighbors.map(({ slug }) => ({ slug }));
}

function getNeighbor(slug: string) {
  return neighbors.find((neighbor) => neighbor.slug === slug);
}

function formatBirthdayDate(
  month: number,
  day: number,
  locale: Locale,
  monthFormat: "short" | "long",
) {
  return new Intl.DateTimeFormat(locale, {
    month: monthFormat,
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2024, month - 1, day)));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale, slug } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();

  const neighbor = getNeighbor(slug);
  if (!neighbor) notFound();

  const locale = requestedLocale;
  const name = getLocalizedText(neighbor.name, locale);
  const t = await getTranslations({ locale, namespace: "neighborProfile" });
  const title = t("metadataTitle", { name });
  const details: string[] = [];

  if (neighbor.birthday) {
    details.push(
      t(
        neighbor.birthday.status === "unverified"
          ? "metadataBirthdayUnverifiedSummary"
          : "metadataBirthdaySummary",
        {
        date: formatBirthdayDate(
          neighbor.birthday.month,
          neighbor.birthday.day,
          locale,
          "long",
        ),
        },
      ),
    );
  }

  const favorites = [
    ...(neighbor.favoriteGifts ?? []).map((id) => {
      const item = itemsById.get(id);
      if (!item) {
        throw new Error(
          `Neighbor "${neighbor.slug}" references unknown item "${id}".`,
        );
      }
      return getLocalizedText(item.name, locale);
    }),
    ...(neighbor.favoriteGiftNames ?? []).map((gift) =>
      getLocalizedText(gift, locale),
    ),
  ];
  if (favorites.length > 0) {
    details.push(
      t("metadataFavoritesSummary", { favorites: favorites.join(", ") }),
    );
  }

  const description =
    details.join(" ") || t("metadataDescriptionEmpty", { name });
  const path = `/neighbors/${neighbor.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        en: `/en${path}`,
        id: `/id${path}`,
        ja: `/ja${path}`,
      },
    },
    openGraph: {
      title,
      description,
      locale,
      type: "profile",
      images: [
        {
          url: neighbor.portrait ?? neighbor.image,
          alt: name,
        },
      ],
    },
  };
}

export default async function NeighborDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: requestedLocale, slug } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();

  const neighbor = getNeighbor(slug);
  if (!neighbor) notFound();

  const locale = requestedLocale;
  setRequestLocale(locale);

  const birthday = neighbor.birthday;
  const birthdayDateShort = birthday
    ? formatBirthdayDate(birthday.month, birthday.day, locale, "short")
    : null;
  const birthdayDateLong = birthday
    ? formatBirthdayDate(birthday.month, birthday.day, locale, "long")
    : null;
  const daysUntilBirthday = birthday
    ? birthday.status === "unverified"
      ? null
      : getDaysUntilBirthday(birthday.month, birthday.day)
    : null;
  const lovedRecipes = getRecipesLovedByNeighbor(recipes, neighbor.id);
  const t = await getTranslations({ locale, namespace: "neighborProfile" });
  const tNavigation = await getTranslations({ locale, namespace: "navigation" });

  return (
    <main className="neighbor-profile-page">
      <div className="page-shell">
        <nav
          aria-label={t("breadcrumbLabel")}
          className="neighbor-breadcrumbs"
        >
          <Link href="/neighbors">{tNavigation("neighbors")}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">
            {getLocalizedText(neighbor.name, locale)}
          </span>
        </nav>
        <NeighborProfile
          birthdayDateLong={birthdayDateLong}
          birthdayDateShort={birthdayDateShort}
          daysUntilBirthday={daysUntilBirthday}
          lovedRecipes={lovedRecipes}
          locale={locale}
          neighbor={neighbor}
        />
      </div>
    </main>
  );
}
