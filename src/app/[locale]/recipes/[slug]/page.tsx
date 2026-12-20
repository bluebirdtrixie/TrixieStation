import { ArrowRight, BookOpenText, ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ApplianceBadge,
  CuisineLabel,
  DishTypeLabel,
  IngredientChip,
  QualityBadge,
  RecipeImage,
  TierBadge,
} from "@/components/recipes/recipe-components";
import { BatchAddButton } from "@/components/recipes/batch-add-button";
import { RecipeDetailActions } from "@/components/recipes/recipe-detail-actions";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getLocalizedText } from "@/lib/catalog";
import { isRecipeComplete } from "@/lib/recipe-domain";
import {
  getRecipeImagePath,
  getRecipeInstructions,
  getRecipeName,
} from "@/lib/recipe-format";
import { getRecipeBySlug, recipes } from "@/lib/recipes";
import type { RecipeItem } from "@/types/catalog";
import itemsData from "../../../../../data/items.json";
import neighborsData from "../../../../../data/neighbors.json";

const items: RecipeItem[] = itemsData;
type NeighborLink = {
  id: string;
  slug: string;
  name: { en: string; id?: string; ja?: string };
};
const neighbors: NeighborLink[] = neighborsData;

export function generateStaticParams() {
  return recipes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale, slug } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();

  const locale = requestedLocale;
  const t = await getTranslations({ locale, namespace: "recipesPage" });
  const name = getRecipeName(recipe, locale);
  const description = `${name}. ${t("detail.intro")}`;
  const path = `/${locale}/recipes/${recipe.slug}`;
  return {
    title: t("detail.metadataTitle", { name }),
    description,
    alternates: {
      canonical: path,
      languages: {
        en: `/en/recipes/${recipe.slug}`,
        id: `/id/recipes/${recipe.slug}`,
        ja: `/ja/recipes/${recipe.slug}`,
      },
    },
    openGraph: {
      title: t("detail.metadataTitle", { name }),
      description,
      images: [getRecipeImagePath(recipe)],
      locale,
      type: "article",
    },
  };
}

export default async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: requestedLocale, slug } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const locale = requestedLocale;
  setRequestLocale(locale);

  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();
  const t = await getTranslations({ locale, namespace: "recipesPage" });
  const name = getRecipeName(recipe, locale);
  const instructions = getRecipeInstructions(recipe, locale);
  const recipeIndex = recipes.findIndex(({ slug: recipeSlug }) => recipeSlug === slug);
  const previous = recipes[recipeIndex - 1];
  const next = recipes[recipeIndex + 1];
  const neighborMap = new Map(neighbors.map((neighbor) => [neighbor.id, neighbor]));
  const lovedBy = recipe.lovedBy.flatMap((id) => {
    const neighbor = neighborMap.get(id);
    return neighbor ? [neighbor] : [];
  });
  const likedBy = recipe.likedBy.flatMap((id) => {
    const neighbor = neighborMap.get(id);
    return neighbor ? [neighbor] : [];
  });
  const jsonLdIngredients =
    recipe.verified && recipe.ingredients.length
      ? recipe.ingredients.flatMap((ingredient) => {
          if (ingredient.type !== "item") return [];
          const item = items.find(({ id }) => id === ingredient.itemId);
          return item ? [getLocalizedText(item.name, locale)] : [];
        })
      : [];
  const jsonLd =
    jsonLdIngredients.length === recipe.ingredients.length && isRecipeComplete(recipe)
      ? {
          "@context": "https://schema.org",
          "@type": "Recipe",
          name,
          image: [getRecipeImagePath(recipe)],
          recipeIngredient: jsonLdIngredients,
          recipeCategory: recipe.dishType ?? undefined,
          recipeCuisine: recipe.cuisine ?? undefined,
        }
      : null;

  return (
    <main className="recipe-detail-page page-shell">
      {jsonLd ? (
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
      ) : null}
      <nav aria-label={t("detail.breadcrumbRecipes")} className="recipe-breadcrumb">
        <Link href="/recipes">{t("detail.breadcrumbRecipes")}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{name}</span>
      </nav>

      <div className="recipe-detail-layout">
        <div className="recipe-detail-main">
          <section aria-labelledby="recipe-detail-title" className="recipe-detail-hero">
            <div className="recipe-detail-art">
              <RecipeImage alt={name} src={getRecipeImagePath(recipe)} />
            </div>
            <div className="recipe-detail-overview">
              <div className="recipe-detail-badges">
                <TierBadge tier={recipe.tier} />
                <QualityBadge quality={recipe.quality} />
              </div>
              <h1 id="recipe-detail-title">{name}</h1>
              <p>{t("detail.intro")}</p>
              <div className="recipe-detail-facts">
                <ApplianceBadge appliance={recipe.appliance} />
                <span>
                  {recipe.ingredients.length
                    ? t("card.ingredientCount", { count: recipe.ingredients.length })
                    : t("card.noIngredients")}
                </span>
              </div>
            </div>
          </section>

          <section aria-labelledby="recipe-method-title" className="recipe-detail-panel">
            <div className="recipe-panel-heading">
              <BookOpenText aria-hidden="true" size={18} />
              <h2 id="recipe-method-title">{t("detail.ingredientsHeading")}</h2>
            </div>
            {recipe.ingredients.length ? (
              <>
                <div className="recipe-ingredient-list">
                  {recipe.ingredients.map((ingredient, index) =>
                    ingredient.type === "category" ? (
                      <details className="recipe-generic-expansion" key={`${ingredient.category}-${index}`}>
                        <summary>
                          <IngredientChip ingredient={ingredient} items={items} locale={locale} />
                        </summary>
                        <p>{t("detail.genericNoItems")}</p>
                      </details>
                    ) : (
                      <IngredientChip
                        ingredient={ingredient}
                        items={items}
                        key={`${ingredient.itemId}-${index}`}
                        locale={locale}
                      />
                    ),
                  )}
                </div>
                <div aria-label={t("detail.cookingMethod")} className="recipe-cooking-flow">
                  <div className="recipe-flow-step">
                    <span>{t("table.ingredients")}</span>
                    <strong>{t("card.ingredientCount", { count: recipe.ingredients.length })}</strong>
                  </div>
                  <ArrowRight aria-hidden="true" size={17} />
                  <div className="recipe-flow-step">
                    <span>{t("detail.cookingMethod")}</span>
                    <strong>
                      {recipe.appliance ? (
                        <ApplianceBadge appliance={recipe.appliance} />
                      ) : (
                        t("card.missingValue")
                      )}
                    </strong>
                  </div>
                  <ArrowRight aria-hidden="true" size={17} />
                  <div className="recipe-flow-result">
                    <RecipeImage alt="" src={getRecipeImagePath(recipe)} />
                  </div>
                </div>
              </>
            ) : null}
            {instructions.length ? (
              <ol className="recipe-method-steps">
                {instructions.map((instruction, index) => (
                  <li key={`${recipe.id}-${index}`}>{instruction}</li>
                ))}
              </ol>
            ) : (
              <p className="recipe-data-empty">{t("detail.dataNotAvailable")}</p>
            )}
          </section>

          <section aria-labelledby="recipe-statistics-title" className="recipe-detail-panel">
            <div className="recipe-panel-heading">
              <h2 id="recipe-statistics-title">{t("detail.statistics")}</h2>
            </div>
            <dl className="recipe-statistics-grid">
              <div><dt>{t("table.tier")}</dt><dd>{recipe.tier ? <TierBadge tier={recipe.tier} /> : t("card.missingValue")}</dd></div>
              <div><dt>{t("controls.appliance")}</dt><dd>{recipe.appliance ? <ApplianceBadge appliance={recipe.appliance} /> : t("card.missingValue")}</dd></div>
              <div><dt>{t("detail.unlockLevel")}</dt><dd>{recipe.unlockLevel ?? t("card.missingValue")}</dd></div>
              <div><dt>{t("detail.strength")}</dt><dd>{recipe.strength ?? t("card.missingValue")}</dd></div>
              <div><dt>{t("detail.sellPrice")}</dt><dd>{recipe.sellPrice === null ? t("card.missingValue") : `${recipe.sellPrice} ${t("detail.dough")}`}</dd></div>
              <div><dt>{t("detail.cuisine")}</dt><dd><CuisineLabel cuisine={recipe.cuisine} /></dd></div>
              <div><dt>{t("detail.dishType")}</dt><dd><DishTypeLabel dishType={recipe.dishType} /></dd></div>
              <div>
                <dt>{t("detail.effect")}</dt>
                <dd>
                  {recipe.effects?.length ? (
                    <ul className="recipe-effect-list">
                      {recipe.effects.map((effect, index) => (
                        <li key={`${effect.name}-${effect.level}-${index}`}>
                          {effect.name} {effect.level}
                          {effect.chance ? (
                            <>
                              {" "}
                              <abbr title={t("detail.effectChanceTooltip")}>(chance)</abbr>
                            </>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : t("card.missingValue")}
                </dd>
              </div>
              <div>
                <dt>{t("detail.lovedBy")}</dt>
                <dd>
                  {lovedBy.length ? (
                    <span className="recipe-detail-neighbor-links">
                      {lovedBy.map((neighbor) => (
                        <Link href={`/neighbors/${neighbor.slug}`} key={neighbor.id}>
                          {getLocalizedText(neighbor.name, locale)}
                        </Link>
                      ))}
                    </span>
                  ) : t("card.missingValue")}
                </dd>
              </div>
            </dl>
          </section>

          {recipe.tier === "secret" ? (
            <section aria-labelledby="recipe-source-title" className="recipe-detail-panel">
              <div className="recipe-panel-heading">
                <h2 id="recipe-source-title">{t("detail.recipeSource")}</h2>
              </div>
              <p className="recipe-data-empty">
                {recipe.recipeFrom ?? t("detail.secretUnavailable")}
              </p>
            </section>
          ) : null}

          {likedBy.length ? (
            <section aria-labelledby="recipe-neighbors-title" className="recipe-detail-panel">
              <div className="recipe-panel-heading">
                <h2 id="recipe-neighbors-title">{t("detail.likedBy")}</h2>
              </div>
              <div className="recipe-neighbor-preferences">
                <div>
                  <h3>{t("detail.likedBy")}</h3>
                  {likedBy.map((neighbor) => (
                    <Link href={`/neighbors/${neighbor.slug}`} key={neighbor.id}>
                      {getLocalizedText(neighbor.name, locale)}
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ) : null}
        </div>

        <aside className="recipe-detail-sidebar">
          <section className="recipe-sidebar-panel">
            <RecipeDetailActions />
            <BatchAddButton recipeId={recipe.id} />
          </section>

          <nav aria-label={t("detail.breadcrumbRecipes")} className="recipe-detail-pagination">
            {previous ? (
              <Link href={`/recipes/${previous.slug}`}>
                <ChevronLeft aria-hidden="true" size={14} />
                <span>{t("detail.previous")}</span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/recipes/${next.slug}`}>
                <span>{t("detail.next")}</span>
                <ChevronRight aria-hidden="true" size={14} />
              </Link>
            ) : <span />}
          </nav>
        </aside>
      </div>
    </main>
  );
}
