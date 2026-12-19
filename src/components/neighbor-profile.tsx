"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CakeSlice,
  ChevronDown,
  Diamond,
  Gift,
  MapPin,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { useState } from "react";
import { RecipeImage } from "@/components/recipes/recipe-components";
import { Link } from "@/i18n/navigation";
import { getLocalizedText } from "@/lib/catalog";
import { getRecipeImagePath, getRecipeName } from "@/lib/recipe-format";
import type {
  Locale,
  LocalizedText,
  Neighbor,
  NeighborPreference,
  Recipe,
} from "@/types/catalog";
import itemData from "../../data/items.json";
import furnitureData from "../../data/furniture.json";

interface NeighborProfileItem {
  id: string;
  slug: string;
  name: LocalizedText;
  image: string;
}

type NeighborRecord = Omit<Neighbor, "category">;
type PreferenceKind = "likes" | "dislikes";

const TAG_PAGE_SIZE = 48;
const PROFILE_EASE = [0.22, 1, 0.36, 1] as const;
const itemsById = new Map(
  (itemData as NeighborProfileItem[]).map((item) => [item.id, item]),
);
const furnitureById = new Map(
  (furnitureData as NeighborProfileItem[]).map((item) => [item.id, item]),
);

function getReference<T extends { id: string }>(
  records: ReadonlyMap<string, T>,
  id: string,
  kind: string,
  neighborSlug: string,
) {
  const record = records.get(id);
  if (!record) {
    throw new Error(
      `Neighbor "${neighborSlug}" references unknown ${kind} "${id}".`,
    );
  }
  return record;
}

function getSectionReveal(index: number, reducedMotion: boolean) {
  if (reducedMotion) return { initial: false as const };

  return {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 },
    transition: {
      duration: 0.5,
      delay: index * 0.07,
      ease: PROFILE_EASE,
    },
  };
}

function getTagId(slug: string, kind: PreferenceKind, index: number) {
  return `${slug}-${kind}-${index}`;
}

function PreferencePanel({
  groups,
  kind,
  neighborSlug,
  hasGifting,
  locale,
}: {
  groups: NeighborPreference[];
  kind: PreferenceKind;
  neighborSlug: string;
  hasGifting?: boolean;
  locale: Locale;
}) {
  const t = useTranslations("neighborProfile");
  const prefersReducedMotion = useReducedMotion() === true;
  const [expandedTags, setExpandedTags] = useState<Record<string, boolean>>({});
  const [visibleCounts, setVisibleCounts] = useState<Record<string, number>>({});
  const title = kind === "likes" ? t("likes") : t("dislikes");

  return (
    <section className={`neighbor-gift-panel neighbor-gift-panel-${kind}`}>
      <h3>{title}</h3>
      {groups.length === 0 ? (
        <p className="neighbor-data-empty">
          {hasGifting === false
            ? t("noGiftingSystem")
            : t("noPreferenceData")}
        </p>
      ) : (
        <div className="neighbor-preference-groups">
          {groups.map((group, index) => {
            const tagId = getTagId(neighborSlug, kind, index);
            const isExpanded = expandedTags[tagId] ?? false;
            const visibleCount = visibleCounts[tagId] ?? TAG_PAGE_SIZE;
            const previewItems = group.items
              .slice(0, 4)
              .map((id) => getReference(itemsById, id, "item", neighborSlug));
            const expandedItems = isExpanded
              ? group.items
                  .slice(0, visibleCount)
                  .map((id) => getReference(itemsById, id, "item", neighborSlug))
              : [];

            return (
              <motion.article
                className="neighbor-preference-group"
                key={`${tagId}-${group.tag}`}
                layout={!prefersReducedMotion}
                transition={{ duration: 0.22, ease: PROFILE_EASE }}
              >
                <button
                  aria-controls={isExpanded ? tagId : undefined}
                  aria-expanded={isExpanded}
                  className="neighbor-preference-toggle"
                  onClick={() =>
                    setExpandedTags((current) => ({
                      ...current,
                      [tagId]: !isExpanded,
                    }))
                  }
                  type="button"
                >
                  <span className="neighbor-preference-tag">#{group.tag}</span>
                  {previewItems.length > 0 && (
                    <span
                      aria-hidden="true"
                      className="neighbor-preference-preview"
                    >
                      {previewItems.map((item) => (
                        <Image
                          alt=""
                          height={24}
                          key={item.id}
                          loading="lazy"
                          src={item.image}
                          width={24}
                        />
                      ))}
                    </span>
                  )}
                  {group.items.length > 0 && (
                    <span className="neighbor-preference-count">
                      {t("itemCount", { count: group.items.length })}
                    </span>
                  )}
                  <ChevronDown
                    aria-hidden="true"
                    className="neighbor-preference-chevron"
                    size={16}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      animate={{ opacity: 1, y: 0 }}
                      className="neighbor-preference-content"
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0, transition: { duration: 0 } }
                          : {
                              opacity: 0,
                              y: -4,
                              transition: { duration: 0.16, ease: "easeIn" },
                            }
                      }
                      id={tagId}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: -5 }
                      }
                      key={tagId}
                      layout={!prefersReducedMotion}
                      transition={{
                        duration: 0.22,
                        ease: PROFILE_EASE,
                      }}
                    >
                      {expandedItems.length === 0 ? (
                        <p className="neighbor-data-empty">
                          {t("noItemsForTag")}
                        </p>
                      ) : (
                        <div className="neighbor-tag-items">
                          {expandedItems.map((item) => (
                            <NeighborItemLink
                              item={item}
                              key={item.id}
                              locale={locale}
                              size="small"
                            />
                          ))}
                        </div>
                      )}
                      {group.items.length > expandedItems.length && (
                        <button
                          className="neighbor-show-more"
                          onClick={() =>
                            setVisibleCounts((current) => ({
                              ...current,
                              [tagId]: visibleCount + TAG_PAGE_SIZE,
                            }))
                          }
                          type="button"
                        >
                          {t("showMore")}
                          <ArrowDown aria-hidden="true" size={14} />
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function NeighborItemLink({
  item,
  locale,
  size,
}: {
  item: NeighborProfileItem;
  locale: Locale;
  size: "small" | "large";
}) {
  const name = getLocalizedText(item.name, locale);

  return (
    <Link
      className={`neighbor-gift-item neighbor-gift-item-${size}`}
      href={`/items/${item.slug}`}
      title={name}
    >
      <Image
        alt=""
        height={size === "large" ? 52 : 40}
        loading="lazy"
        src={item.image}
        width={size === "large" ? 52 : 40}
      />
      <span>{name}</span>
    </Link>
  );
}

export function NeighborProfile({
  neighbor,
  locale,
  birthdayDateShort,
  birthdayDateLong,
  daysUntilBirthday,
  lovedRecipes,
}: {
  neighbor: NeighborRecord;
  locale: Locale;
  birthdayDateShort: string | null;
  birthdayDateLong: string | null;
  daysUntilBirthday: number | null;
  lovedRecipes: Recipe[];
}) {
  const t = useTranslations("neighborProfile");
  const prefersReducedMotion = useReducedMotion() === true;
  const name = getLocalizedText(neighbor.name, locale);
  const portrait = neighbor.portrait ?? neighbor.image;
  const favoriteIds = neighbor.favoriteGifts ?? [];
  const favoriteGiftNames = neighbor.favoriteGiftNames ?? [];
  const favoriteItems = favoriteIds.map((id) =>
    getReference(itemsById, id, "item", neighbor.slug),
  );
  const favoriteCount = favoriteItems.length + favoriteGiftNames.length;
  const decorations = (neighbor.decorations ?? []).map((id) =>
    getReference(furnitureById, id, "decoration", neighbor.slug),
  );
  const signatureRecipe = neighbor.signatureRecipe;
  const routine = [...(neighbor.routine ?? [])].sort(
    (left, right) =>
      ["morning", "afternoon", "evening", "night"].indexOf(left.time) -
      ["morning", "afternoon", "evening", "night"].indexOf(right.time),
  );
  const birthdayUnverified = neighbor.birthday?.status === "unverified";
  const countdown = birthdayUnverified
    ? t("birthdayUnverified")
    : daysUntilBirthday === null
      ? t("birthdayUnknown")
      : daysUntilBirthday === 0
        ? t("birthdayToday")
        : t("birthdayInDays", { count: daysUntilBirthday });
  const motionHover = prefersReducedMotion ? undefined : { y: -2 };

  return (
    <MotionConfig reducedMotion="user">
      <div className="neighbor-profile-content">
        <motion.header
          className="neighbor-profile-hero neighbor-profile-card"
          {...getSectionReveal(0, prefersReducedMotion)}
          whileHover={motionHover}
        >
          <div className="neighbor-portrait-frame">
            <Image
              alt={name}
              className="neighbor-portrait"
              height={280}
              priority
              sizes="(max-width: 767px) 100vw, 380px"
              src={portrait}
              width={280}
            />
          </div>

          <div className="neighbor-profile-overview">
            <div className="neighbor-profile-title-row">
              <h1>{name}</h1>
              {neighbor.gender && (
                <span
                  aria-label={t(`gender.${neighbor.gender}`)}
                  className={`neighbor-gender-badge neighbor-gender-${neighbor.gender}`}
                >
                  {neighbor.gender === "female" ? "♀" : "♂"}
                </span>
              )}
            </div>
            <p className="neighbor-role">
              {getLocalizedText(neighbor.role, locale)}
              {neighbor.galaxy && (
                <>
                  <span aria-hidden="true"> · </span>
                  {neighbor.galaxy}
                </>
              )}
            </p>
            {neighbor.alias && (
              <p className="neighbor-alias">
                {t("alsoKnownAs", { alias: neighbor.alias })}
              </p>
            )}
            {neighbor.traits && neighbor.traits.length > 0 && (
              <div aria-label={t("traits")} className="neighbor-traits">
                {neighbor.traits.map((trait) => (
                  <span className="neighbor-trait" key={trait}>
                    {trait}
                  </span>
                ))}
              </div>
            )}

            <div className="neighbor-profile-stats">
              <div className="neighbor-profile-stat">
                <span className="neighbor-stat-label">
                  <CakeSlice aria-hidden="true" size={15} />
                  {t("birthday")}
                </span>
                <strong>{birthdayDateShort ?? t("birthdayUnknown")}</strong>
                {birthdayDateShort &&
                  (daysUntilBirthday !== null || birthdayUnverified) && (
                    <span className="neighbor-stat-detail">{countdown}</span>
                  )}
              </div>

              <div className="neighbor-profile-stat">
                <span className="neighbor-stat-label">
                  <Gift aria-hidden="true" size={15} />
                  {t("favorites")}
                </span>
                {favoriteItems.length > 0 ? (
                  <span
                    aria-hidden="true"
                    className="neighbor-favorite-preview"
                  >
                    {favoriteItems.slice(0, 3).map((item) => (
                      <Image
                        alt=""
                        height={28}
                        key={item.id}
                        src={item.image}
                        width={28}
                      />
                    ))}
                  </span>
                ) : null}
                {favoriteGiftNames.length > 0 && (
                  <span className="neighbor-favorite-name-preview">
                    {favoriteGiftNames
                      .slice(0, 3)
                      .map((gift) => getLocalizedText(gift, locale))
                      .join(", ")}
                  </span>
                )}
                {favoriteCount === 0 ? (
                  <strong>
                    {neighbor.hasGifting === false
                      ? t("noGiftingSystem")
                      : t("noFavoriteData")}
                  </strong>
                ) : (
                  <strong>
                    {t("favoriteCount", { count: favoriteCount })}
                  </strong>
                )}
                <a className="neighbor-stat-link" href="#gifts">
                  {t("giftGuide")}
                  <ArrowRight aria-hidden="true" size={14} />
                </a>
              </div>

              {signatureRecipe ? (
                <Link
                  aria-label={t("openSignatureRecipe", {
                    name: getLocalizedText(signatureRecipe.name, locale),
                  })}
                  className="neighbor-profile-stat neighbor-profile-stat-link"
                  href={`/recipes/${signatureRecipe.slug}`}
                >
                  <span className="neighbor-stat-label">
                    <BookOpen aria-hidden="true" size={15} />
                    {t("signatureRecipe")}
                  </span>
                  <Image
                    alt=""
                    className="neighbor-recipe-icon"
                    height={34}
                    src={signatureRecipe.icon}
                    width={34}
                  />
                  <strong>{getLocalizedText(signatureRecipe.name, locale)}</strong>
                  <span className="neighbor-stat-detail">
                    {t("signatureRecipe")}
                  </span>
                </Link>
              ) : (
                <div className="neighbor-profile-stat">
                  <span className="neighbor-stat-label">
                    <BookOpen aria-hidden="true" size={15} />
                    {t("signatureRecipe")}
                  </span>
                  <strong>{t("noSignatureRecipeData")}</strong>
                </div>
              )}
            </div>
          </div>
        </motion.header>

        <motion.section
          className="neighbor-profile-card neighbor-gifts-section"
          id="gifts"
          {...getSectionReveal(1, prefersReducedMotion)}
          whileHover={motionHover}
        >
          <h2 className="neighbor-profile-section-title">
            <Diamond aria-hidden="true" size={19} />
            {t("giftPreferences")}
          </h2>
          <div className="neighbor-gift-columns">
            <section className="neighbor-gift-panel neighbor-gift-panel-favorites">
              <h3>{t("favoriteGifts")}</h3>
              {favoriteCount === 0 ? (
                <p className="neighbor-data-empty">
                  {neighbor.hasGifting === false
                    ? t("noGiftingSystem")
                    : t("noFavoriteData")}
                </p>
              ) : (
                <div className="neighbor-favorite-grid">
                  {favoriteItems.map((item) => (
                    <NeighborItemLink
                      item={item}
                      key={item.id}
                      locale={locale}
                      size="large"
                    />
                  ))}
                  {favoriteGiftNames.map((gift, index) => {
                    const giftName = getLocalizedText(gift, locale);
                    return (
                      <div
                        className="neighbor-gift-name"
                        key={`${giftName}-${index}`}
                      >
                        {giftName}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
            <PreferencePanel
              groups={neighbor.likes ?? []}
              hasGifting={neighbor.hasGifting}
              kind="likes"
              locale={locale}
              neighborSlug={neighbor.slug}
            />
            <PreferencePanel
              groups={neighbor.dislikes ?? []}
              hasGifting={neighbor.hasGifting}
              kind="dislikes"
              locale={locale}
              neighborSlug={neighbor.slug}
            />
          </div>
          <p className="neighbor-preference-note">{t("preferenceNote")}</p>
        </motion.section>

        <motion.section
          className="neighbor-profile-card neighbor-loved-recipes-section"
          {...getSectionReveal(2, prefersReducedMotion)}
          whileHover={motionHover}
        >
          <h2 className="neighbor-profile-section-title">
            <BookOpen aria-hidden="true" size={19} />
            {t("lovedRecipes")}
          </h2>
          {lovedRecipes.length ? (
            <div className="neighbor-loved-recipes-grid">
              {lovedRecipes.map((recipe) => (
                <Link
                  className="neighbor-loved-recipe"
                  href={`/recipes/${recipe.slug}`}
                  key={recipe.id}
                >
                  <span className="neighbor-loved-recipe-image">
                    <RecipeImage
                      alt=""
                      src={getRecipeImagePath(recipe)}
                    />
                  </span>
                  <span>{getRecipeName(recipe, locale)}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="neighbor-data-empty">{t("noLovedRecipes")}</p>
          )}
        </motion.section>

        <div className="neighbor-profile-lower-grid">
          <motion.section
            className="neighbor-profile-card neighbor-routine-section"
            {...getSectionReveal(3, prefersReducedMotion)}
            whileHover={motionHover}
          >
            <h2 className="neighbor-profile-section-title">
              <CalendarDays aria-hidden="true" size={19} />
              {t("birthdayRoutine")}
            </h2>
            {birthdayDateLong ? (
              <div className="neighbor-birthday-summary">
                <p>{birthdayDateLong}</p>
                <span>{countdown}</span>
              </div>
            ) : (
              <p className="neighbor-data-empty">{t("birthdayUnknown")}</p>
            )}
            <div className="neighbor-routine">
              <h3>{t("routine")}</h3>
              {routine.length === 0 ? (
                <p className="neighbor-data-empty">{t("noRoutineData")}</p>
              ) : (
                <ul>
                  {routine.map((slot) => (
                    <li key={`${slot.time}-${slot.location.en}`}>
                      <span>
                        <CalendarDays aria-hidden="true" size={15} />
                        {t(`times.${slot.time}`)}
                      </span>
                      <span>
                        <MapPin aria-hidden="true" size={14} />
                        {getLocalizedText(slot.location, locale)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.section>

          <motion.section
            className="neighbor-profile-card neighbor-decorations-section"
            {...getSectionReveal(4, prefersReducedMotion)}
            whileHover={motionHover}
          >
            <h2 className="neighbor-profile-section-title">
              <Gift aria-hidden="true" size={19} />
              {t("planetDecorations")}
            </h2>
            {decorations.length === 0 ? (
              <p className="neighbor-decoration-empty">
                {t("noDecorationData")}
              </p>
            ) : (
              <div className="neighbor-decoration-grid">
                {decorations.map((item) => (
                  <NeighborItemLink
                    item={item}
                    key={item.id}
                    locale={locale}
                    size="large"
                  />
                ))}
              </div>
            )}
          </motion.section>
        </div>
      </div>
    </MotionConfig>
  );
}
