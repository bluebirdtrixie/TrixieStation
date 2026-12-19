"use client";

import {
  ArrowLeft,
  ArrowRight,
  ChefHat,
  Grid2X2,
  List,
  Search,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  RecipeCard,
  RecipeTable,
} from "@/components/recipes/recipe-components";
import {
  type RecipeMultiFilterKey,
  type RecipeSearchEntry,
  filterRecipeList,
  getRecipeApplianceFilters,
  getRecipeCurrentPage,
  getRecipeFilterOptions,
  getRecipeMultiFilters,
  searchRecipes,
  setRecipeApplianceFilters,
  setRecipeMultiFilters,
  setRecipePageParams,
  sortRecipes,
} from "@/lib/recipe-domain";
import type {
  Locale,
  Recipe,
  RecipeAppliance,
  RecipeCuisine,
  RecipeDishType,
  RecipeItem,
} from "@/types/catalog";

const pageSize = 24;
const sortKeys = ["name", "quality", "strength", "sellPrice", "unlockLevel"] as const;
type SortKey = (typeof sortKeys)[number];
const applianceLabels: Record<
  RecipeAppliance,
  "values.appliances.cookingPot" | "values.appliances.blender" | "values.appliances.oven"
> = {
  "cooking-pot": "values.appliances.cookingPot",
  blender: "values.appliances.blender",
  oven: "values.appliances.oven",
};

const cuisineLabels: Record<
  RecipeCuisine,
  "values.cuisines.hexian" | "values.cuisines.norvan" | "values.cuisines.taffean"
> = {
  hexian: "values.cuisines.hexian",
  norvan: "values.cuisines.norvan",
  taffean: "values.cuisines.taffean",
};

const dishTypeLabels: Record<
  RecipeDishType,
  | "values.dishTypes.dessert"
  | "values.dishTypes.drink"
  | "values.dishTypes.soup"
  | "values.dishTypes.stew"
  | "values.dishTypes.mainDish"
  | "values.dishTypes.stirFry"
  | "values.dishTypes.friedFood"
  | "values.dishTypes.grilledDish"
> = {
  dessert: "values.dishTypes.dessert",
  drink: "values.dishTypes.drink",
  soup: "values.dishTypes.soup",
  stew: "values.dishTypes.stew",
  "main-dish": "values.dishTypes.mainDish",
  "stir-fry": "values.dishTypes.stirFry",
  "fried-food": "values.dishTypes.friedFood",
  "grilled-dish": "values.dishTypes.grilledDish",
};

interface RecipeFilterOption {
  value: string;
  label: string;
}

function RecipeFilterGroup({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: RecipeFilterOption[];
  selected: readonly string[];
  onToggle: (value: string) => void;
}) {
  if (!options.length) return null;

  return (
    <fieldset className="recipe-value-filter">
      <legend>{label}</legend>
      <div aria-label={label} className="recipe-appliance-options" role="group">
        {options.map(({ value, label: optionLabel }) => (
          <button
            aria-pressed={selected.includes(value)}
            key={value}
            onClick={() => onToggle(value)}
            type="button"
          >
            {optionLabel}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
function RecipeListingContent({
  recipes,
  items,
  searchIndex,
  locale,
}: {
  recipes: Recipe[];
  items: RecipeItem[];
  searchIndex: RecipeSearchEntry[];
  locale: Locale;
}) {
  const t = useTranslations("recipesPage");
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") ?? "";
  const pathname = usePathname();
  const [query, setQuery] = useState(queryParam);
  const querySyncTimer = useRef<number | null>(null);
  const searchResults = useMemo(
    () => searchRecipes(searchIndex, query),
    [searchIndex, query],
  );
  const filterOptions = getRecipeFilterOptions(recipes);
  const selectedAppliances = getRecipeApplianceFilters(searchParams);
  const selectedCuisines = getRecipeMultiFilters(
    searchParams,
    "cuisine",
    filterOptions.cuisine,
  );
  const selectedDishTypes = getRecipeMultiFilters(
    searchParams,
    "dishType",
    filterOptions.dishType,
  );
  const selectedEffects = getRecipeMultiFilters(
    searchParams,
    "effect",
    filterOptions.effects,
  );
  const filteredResults = filterRecipeList(searchResults, {
    tier: [],
    appliance: selectedAppliances,
    quality: [],
    cuisine: selectedCuisines,
    dishType: selectedDishTypes,
    effects: selectedEffects,
    ingredients: [],
    status: "all",
    completeness: "all",
    cookedIds: [],
  });
  const requestedSort = searchParams.get("sort") ?? "name";
  const sortBy = sortKeys.includes(requestedSort as SortKey)
    ? (requestedSort as SortKey)
    : "name";
  const view = searchParams.get("view") === "table" ? "table" : "grid";
  const sorted = sortRecipes(filteredResults, sortBy, locale);
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = getRecipeCurrentPage(
    searchParams.get("page"),
    totalPages,
    query.trim() !== queryParam,
  );
  const visibleRecipes = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const replaceParams = useCallback(
    (update: (params: URLSearchParams) => void, resetPage = true) => {
      const params = new URLSearchParams(window.location.search);
      update(params);
      if (resetPage) params.delete("page");
      const queryString = params.toString();
      window.history.replaceState(
        null,
        "",
        `${pathname}${queryString ? `?${queryString}` : ""}`,
      );
    },
    [pathname],
  );

  useEffect(() => {
    if (query.trim() === queryParam) return;
    querySyncTimer.current = window.setTimeout(() => {
      querySyncTimer.current = null;
      replaceParams((params) => {
        const value = query.trim();
        if (value) params.set("q", value);
        else params.delete("q");
      });
    }, 120);
    return () => {
      if (querySyncTimer.current !== null) {
        window.clearTimeout(querySyncTimer.current);
        querySyncTimer.current = null;
      }
    };
  }, [query, queryParam, replaceParams]);

  const setSingleFilter = (key: string, value: string) => {
    replaceParams((params) => {
      if (value === "all" || !value) params.delete(key);
      else params.set(key, value);
    });
  };

  const toggleApplianceFilter = (appliance: RecipeAppliance) => {
    const next = selectedAppliances.includes(appliance)
      ? selectedAppliances.filter((selected) => selected !== appliance)
      : [...selectedAppliances, appliance];
    replaceParams((params) => setRecipeApplianceFilters(params, next));
  };

  const toggleValueFilter = (
    key: RecipeMultiFilterKey,
    selected: string[],
    value: string,
    options: string[],
  ) => {
    const next = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];
    replaceParams((params) => setRecipeMultiFilters(params, key, next, options));
  };

  const clearSearch = () => {
    setQuery("");
    replaceParams((params) => {
      ["q", "appliance", "cuisine", "dishType", "effect"].forEach((key) =>
        params.delete(key),
      );
    });
  };

  const movePage = (offset: -1 | 1) => {
    if (querySyncTimer.current !== null) {
      window.clearTimeout(querySyncTimer.current);
      querySyncTimer.current = null;
    }
    replaceParams((params) => {
      const pageInUrl = getRecipeCurrentPage(
        params.get("page"),
        totalPages,
        query.trim() !== (params.get("q") ?? ""),
      );
      const page = Math.min(totalPages, Math.max(1, pageInUrl + offset));
      setRecipePageParams(params, page, query);
    }, false);
  };

  return (
    <main className="recipe-page-shell page-shell">
      <header className="recipe-list-header">
        <div>
          <p className="recipe-page-kicker">{t("totalRecipes", { count: recipes.length })}</p>
          <h1>{t("title")}</h1>
          <p className="recipe-list-description">{t("description")}</p>
        </div>
      </header>

      <div className="recipe-search-row">
        <label className="recipe-search">
          <span className="sr-only">{t("searchLabel")}</span>
          <Search aria-hidden="true" size={17} />
          <input
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder={t("searchPlaceholder")}
            type="search"
            value={query}
          />
          {query ? (
            <button
              aria-label={t("clearSearch")}
              onClick={() => setQuery("")}
              type="button"
            >
              <X aria-hidden="true" size={16} />
            </button>
          ) : null}
        </label>
        <div aria-label={t("controls.viewLabel")} className="recipe-view-toggle">
          <button
            aria-label={t("controls.grid")}
            aria-pressed={view === "grid"}
            onClick={() => setSingleFilter("view", "grid")}
            type="button"
          >
            <Grid2X2 aria-hidden="true" size={16} />
            <span>{t("controls.grid")}</span>
          </button>
          <button
            aria-label={t("controls.table")}
            aria-pressed={view === "table"}
            onClick={() => setSingleFilter("view", "table")}
            type="button"
          >
            <List aria-hidden="true" size={16} />
            <span>{t("controls.table")}</span>
          </button>
        </div>
      </div>

      <div className="recipe-sort-row">
        <RecipeFilterGroup
          label={t("controls.appliance")}
          onToggle={(value) => {
            const appliance = filterOptions.appliance.find((option) => option === value);
            if (appliance) toggleApplianceFilter(appliance);
          }}
          options={filterOptions.appliance.map((value) => ({
            value,
            label: t(applianceLabels[value]),
          }))}
          selected={selectedAppliances}
        />
        <RecipeFilterGroup
          label={t("controls.cuisine")}
          onToggle={(value) =>
            toggleValueFilter("cuisine", selectedCuisines, value, filterOptions.cuisine)
          }
          options={filterOptions.cuisine.map((value) => ({
            value,
            label: t(cuisineLabels[value]),
          }))}
          selected={selectedCuisines}
        />
        <RecipeFilterGroup
          label={t("controls.dishType")}
          onToggle={(value) =>
            toggleValueFilter("dishType", selectedDishTypes, value, filterOptions.dishType)
          }
          options={filterOptions.dishType.map((value) => ({
            value,
            label: t(dishTypeLabels[value]),
          }))}
          selected={selectedDishTypes}
        />
        <RecipeFilterGroup
          label={t("controls.effect")}
          onToggle={(value) =>
            toggleValueFilter("effect", selectedEffects, value, filterOptions.effects)
          }
          options={filterOptions.effects.map((value) => ({ value, label: value }))}
          selected={selectedEffects}
        />
        <label className="recipe-sort-select">
          <span>{t("controls.sortLabel")}</span>
          <select onChange={(event) => setSingleFilter("sort", event.currentTarget.value)} value={sortBy}>
            <option value="name">{t("sort.name")}</option>
            <option value="quality">{t("sort.quality")}</option>
            <option value="strength">{t("sort.strength")}</option>
            <option value="sellPrice">{t("sort.sellPrice")}</option>
            <option value="unlockLevel">{t("sort.unlockLevel")}</option>
          </select>
        </label>
      </div>

      <div className="recipe-results-heading">
        <p aria-live="polite" className="recipe-results-count">
          {t("resultCount", { count: sorted.length })}
        </p>
      </div>

      {sorted.length === 0 ? (
        <section className="recipe-empty-state">
          <ChefHat aria-hidden="true" size={26} />
          <h2>{t("noResults")}</h2>
          <p>{t("noResultsHint")}</p>
          <button className="recipe-button recipe-button-primary" onClick={clearSearch} type="button">
            {selectedAppliances.length ||
            selectedCuisines.length ||
            selectedDishTypes.length ||
            selectedEffects.length
              ? t("controls.resetFilters")
              : t("clearSearch")}
          </button>
        </section>
      ) : view === "table" ? (
        <RecipeTable locale={locale} recipes={visibleRecipes} />
      ) : (
        <div className="recipe-card-grid">
          {visibleRecipes.map((recipe) => (
            <RecipeCard items={items} key={recipe.id} locale={locale} recipe={recipe} />
          ))}
        </div>
      )}

      {sorted.length > pageSize ? (
        <nav aria-label={t("pageLabel", { page: currentPage, total: totalPages })} className="recipe-pagination">
          <button
            aria-label={t("previousPage")}
            disabled={currentPage === 1}
            onClick={() => movePage(-1)}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            <span>{t("previousPage")}</span>
          </button>
          <span>{t("pageLabel", { page: currentPage, total: totalPages })}</span>
          <button
            aria-label={t("nextPage")}
            disabled={currentPage === totalPages}
            onClick={() => movePage(1)}
            type="button"
          >
            <span>{t("nextPage")}</span>
            <ArrowRight aria-hidden="true" size={15} />
          </button>
        </nav>
      ) : null}
    </main>
  );
}

export function RecipeListSkeleton() {
  const t = useTranslations("recipesPage");
  return (
    <div aria-label={t("loading")} aria-busy="true" className="recipe-card-grid">
      {Array.from({ length: 6 }, (_, index) => (
        <div className="recipe-card-skeleton" key={index}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}

export function RecipeListing(props: {
  recipes: Recipe[];
  items: RecipeItem[];
  searchIndex: RecipeSearchEntry[];
  locale: Locale;
}) {
  return (
    <Suspense fallback={<RecipeListSkeleton />}>
      <RecipeListingContent {...props} />
    </Suspense>
  );
}
