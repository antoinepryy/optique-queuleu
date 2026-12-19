"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  brands,
  categoryLabels,
  tendances,
  type BrandCategory,
} from "./brands-data";
import UniversBrandCard from "./UniversBrandCard";
import SectionTitle from "@/components/SectionTitle";

const allCategories = Object.keys(categoryLabels) as BrandCategory[];

type ExplorerFilter = BrandCategory | "all" | "francais";

function parseFilter(value: string | null): ExplorerFilter {
  if (value === "francais") return value;
  return allCategories.includes(value as BrandCategory) ? (value as BrandCategory) : "all";
}

/**
 * Explorateur dont le filtre de départ vient de l'URL : /marques?categorie=enfant
 * (lien « Enfants » du menu). À rendre dans un <Suspense> : la page reste statique,
 * le HTML prérendu est l'explorateur non filtré (fallback).
 */
export function BrandsExplorerFromUrl() {
  const initialCategory = parseFilter(useSearchParams().get("categorie"));
  return <BrandsExplorer key={initialCategory} initialCategory={initialCategory} />;
}

export default function BrandsExplorer({
  initialCategory = "all",
}: {
  initialCategory?: ExplorerFilter;
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ExplorerFilter>(initialCategory);

  const filteredBrands = useMemo(() => {
    let result = brands;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.country.toLowerCase().includes(q)
      );
    }
    if (activeCategory === "tendance") {
      // L'ordre de la sélection, pas celui du catalogue.
      result = tendances.filter((b) => result.includes(b));
    } else if (activeCategory === "francais") {
      result = result.filter((b) => b.french);
    } else if (activeCategory !== "all") {
      result = result.filter((b) => b.categories.includes(activeCategory));
    }
    return result;
  }, [search, activeCategory]);

  const frenchCount = useMemo(
    () => brands.filter((b) => b.french).length,
    []
  );

  const hasFilter = activeCategory !== "all" || search.trim() !== "";

  return (
    <section className="bg-muted py-16 sm:py-24" aria-label="Explorer toutes les marques">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle>Toutes nos marques</SectionTitle>

        {/* Sticky Search + Filters bar */}
        <div className="-mx-6 mb-8 bg-muted px-6 py-5 lg:sticky lg:top-[4.25rem] lg:z-30 lg:-mx-8 lg:px-8">
          <div className="space-y-4">
            <div className="relative max-w-xl">
              <svg
                className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="search"
                placeholder="Rechercher une marque…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Rechercher une marque de lunettes"
                className="w-full rounded-sm border border-[#8496a4] bg-white py-3 pl-14 pr-20 text-base text-foreground placeholder:text-muted-foreground"
              />
              <span
                className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-sm tabular-nums text-muted-foreground"
                role="status"
                aria-live="polite"
              >
                {filteredBrands.length}{filteredBrands.length !== brands.length ? `/${brands.length}` : ""}
              </span>
            </div>

            <nav className="flex flex-wrap items-center gap-2" aria-label="Filtres par catégorie">
              <FilterButton
                active={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                count={brands.length}
                ariaLabel="Voir toutes les marques"
              >
                Toutes
              </FilterButton>
              <FilterButton
                active={activeCategory === "francais"}
                onClick={() => setActiveCategory("francais")}
                count={frenchCount}
                ariaLabel="Filtrer les marques françaises"
              >
                Françaises
              </FilterButton>
              {allCategories.map((cat) => (
                <FilterButton
                  key={cat}
                  active={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  count={
                    brands.filter((b) => b.categories.includes(cat)).length
                  }
                  ariaLabel={`Filtrer les marques ${categoryLabels[cat]}`}
                >
                  {categoryLabels[cat]}
                </FilterButton>
              ))}
              {hasFilter && (
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("all");
                  }}
                  className="ml-1 inline-flex items-center gap-1 rounded-sm px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-white hover:text-foreground"
                  aria-label="Réinitialiser les filtres"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Réinitialiser
                </button>
              )}
            </nav>
          </div>
        </div>

        {filteredBrands.length > 0 ? (
          <MotionConfig reducedMotion="user">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredBrands.map((brand) => (
                <motion.li
                  key={brand.slug}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <UniversBrandCard brand={brand} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          </MotionConfig>
        ) : (
          <div className="py-12">
            <p className="text-lg font-semibold text-foreground">
              Aucune marque trouvée
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Essayez un autre mot-clé ou changez de catégorie.</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className="btn btn-primary mt-6"
              aria-label="Réinitialiser les filtres et voir toutes les marques"
            >
              Voir toutes les marques
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function FilterButton({
  children,
  active,
  onClick,
  count,
  ariaLabel,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  count: number;
  ariaLabel?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-sm border px-3.5 text-sm font-medium transition-colors ${
        active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
      }`}
    >
      {children}
      <span
        className={`text-xs ${active ? "text-white/80" : "text-muted-foreground"}`}
        aria-label={`${count} marque${count > 1 ? 's' : ''}`}
      >
        {count}
      </span>
    </button>
  );
}
