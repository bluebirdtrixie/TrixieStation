"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { usePathname, useRouter, Link } from "@/i18n/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { SearchInput } from "@/components/search-input";
import { getLocalizedText } from "@/lib/catalog";
import {
  filterNeighbors,
  getNeighborNameHighlight,
} from "@/lib/neighbor-search";
import type { Neighbor } from "@/types/catalog";

type NeighborRecord = Omit<Neighbor, "category">;

const MotionLink = motion.create(Link);

interface NeighborsDirectoryProps {
  neighbors: NeighborRecord[];
  initialQuery: string;
}

function HighlightedName({ name, query }: { name: string; query: string }) {
  const range = getNeighborNameHighlight(name, query);
  if (!range) return <>{name}</>;

  return (
    <>
      {name.slice(0, range.start)}
      <mark className="neighbor-highlight">
        {name.slice(range.start, range.end)}
      </mark>
      {name.slice(range.end)}
    </>
  );
}

export function NeighborsDirectory({
  neighbors,
  initialQuery,
}: NeighborsDirectoryProps) {
  const locale = useLocale();
  const t = useTranslations("neighborsPage");
  const tNavigation = useTranslations("navigation");
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion() === true;
  const initialQueryRef = useRef(initialQuery);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [query, setQuery] = useState(initialQuery);

  const filteredNeighbors = useMemo(
    () => filterNeighbors(neighbors, query),
    [neighbors, query],
  );

  useEffect(() => {
    if (initialQueryRef.current !== initialQuery) {
      initialQueryRef.current = initialQuery;
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (query.trim()) {
        params.set("q", query);
      } else {
        params.delete("q");
      }

      const search = params.toString();
      const currentSearch = window.location.search.replace(/^\?/, "");
      if (search === currentSearch) return;

      router.replace(`${pathname}${search ? `?${search}` : ""}`, {
        scroll: false,
      });
    }, 125);

    return () => window.clearTimeout(timeout);
  }, [pathname, query, router]);

  function updateQuery(nextQuery: string) {
    setHasInteracted(true);
    setQuery(nextQuery);
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="neighbors-directory">
        <div className="neighbor-search">
          <SearchInput
            clearLabel={tNavigation("clearSearch")}
            id="neighbor-search"
            label={t("searchLabel")}
            onQueryChange={updateQuery}
            placeholder={t("searchPlaceholder")}
            query={query}
          />
        </div>
        <p aria-live="polite" className="neighbor-result-count" role="status">
          {t("resultCount", { count: filteredNeighbors.length })}
        </p>

        <div className="neighbor-grid">
          <AnimatePresence mode="popLayout">
            {filteredNeighbors.map((neighbor, index) => {
              const name = getLocalizedText(neighbor.name, locale);
              const staggerDelay = !hasInteracted
                ? Math.min(index * 0.035, 0.6)
                : 0;

              return (
                <MotionLink
                  animate={{ opacity: 1, y: 0 }}
                  className="neighbor-card"
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, transition: { duration: 0 } }
                      : {
                          opacity: 0,
                          y: -4,
                          transition: { duration: 0.16, ease: "easeIn" },
                        }
                  }
                  href={`/neighbors/${neighbor.slug}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          opacity: 0,
                          y: hasInteracted ? 6 : 12,
                        }
                  }
                  key={neighbor.id}
                  layout={!prefersReducedMotion}
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -2 }
                  }
                  transition={{
                    duration: 0.18,
                    delay: staggerDelay,
                    ease: "easeOut",
                    layout: { duration: 0.18, ease: "easeOut" },
                  }}
                >
                  <Image
                    alt=""
                    className="neighbor-avatar"
                    height={40}
                    src={neighbor.image}
                    width={40}
                  />
                  <h2>
                    <HighlightedName name={name} query={query} />
                  </h2>
                </MotionLink>
              );
            })}
          </AnimatePresence>
        </div>

        <AnimatePresence initial={false}>
          {filteredNeighbors.length === 0 && (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="neighbor-empty"
              exit={
                prefersReducedMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { opacity: 0, y: -4, transition: { duration: 0.16 } }
              }
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 8 }
              }
              key="no-neighbors"
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <span className="neighbor-empty-icon">
                <Search aria-hidden="true" size={18} />
              </span>
              <p>{t("noResults", { query: query.trim() })}</p>
              <button
                className="neighbor-clear-button"
                onClick={() => updateQuery("")}
                type="button"
              >
                {tNavigation("clearSearch")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
}
