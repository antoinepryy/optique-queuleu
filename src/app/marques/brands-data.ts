import catalogue from "./catalogue.json";

export type BrandCategory =
  | "luxe"
  | "createur"
  | "sport"
  | "enfant"
  | "eco"
  | "tendance";

/**
 * Les cinq univers du plan 2026-2027 (section 5). L'ordre de `universList`
 * est l'ordre d'affichage sur /marques ; libellés et accroches viennent du plan.
 */
export type BrandUnivers =
  | "createurs-acetates"
  | "design-legerete"
  | "savoir-faire-francais"
  | "sport-performance"
  | "mode-maisons";

export interface UniversInfo {
  id: BrandUnivers;
  label: string;
  tagline: string;
}

export const universList: readonly UniversInfo[] = [
  {
    id: "createurs-acetates",
    label: "Cr\u00E9ateurs & ac\u00E9tates",
    tagline: "Pour les clients qui cherchent une monture avec du caract\u00E8re.",
  },
  {
    id: "design-legerete",
    label: "Design & l\u00E9g\u00E8ret\u00E9",
    tagline: "Lignes fines, confort, titane et minimalisme.",
  },
  {
    id: "savoir-faire-francais",
    label: "Savoir-faire fran\u00E7ais",
    tagline: "Fabrication, mati\u00E8re et identit\u00E9.",
  },
  {
    id: "sport-performance",
    label: "Sport & performance",
    tagline: "\u00C9quipements adapt\u00E9s aux pratiques sportives et aux besoins techniques.",
  },
  {
    id: "mode-maisons",
    label: "Mode & maisons reconnues",
    tagline: "Une s\u00E9lection compl\u00E9mentaire coh\u00E9rente avec le magasin.",
  },
];

export function getUnivers(id: BrandUnivers): UniversInfo {
  const info = universList.find((u) => u.id === id);
  if (!info) throw new Error(`Univers inconnu : ${id}`);
  return info;
}

export type PriceRange = "\u20AC" | "\u20AC\u20AC" | "\u20AC\u20AC\u20AC" | "\u20AC\u20AC\u20AC\u20AC";

export interface Brand {
  name: string;
  slug: string;
  image: string | null;
  heroImage?: string;
  /** Photo propre à la page d'accueil, sinon `heroImage` (`image` peut être un logo). */
  homeImage?: string;
  country: string;
  priceRange?: PriceRange;
  /** Univers du plan 2026-2027, obligatoire (contrôlé par check:brands). */
  univers: BrandUnivers;
  /** « tendance » n'est pas saisie ici : elle vient de la liste `tendances`. */
  categories: BrandCategory[];
  french: boolean;
  description?: string;
  website?: string;
  ecoResponsible?: boolean;
  artisanal?: boolean;
  /** « Pourquoi nous l'avons choisie » : une phrase, affichée sur la fiche seulement si remplie. */
  whyChosen?: string;
  /** Phrase `whyChosen` rédigée par nous, à faire valider par Romain. */
  whyChosenToValidate?: boolean;
  /** Ajoutée par l'assistant de Romain, qui ne peut modifier ou retirer que celles-ci. */
  addedByAssistant?: boolean;
}

export const categoryLabels: Record<BrandCategory, string> = {
  luxe: "Luxe",
  createur: "Cr\u00E9ateurs",
  sport: "Sport & Outdoor",
  enfant: "Enfant",
  eco: "\u00C9co-responsable",
  tendance: "Tendance",
};

/**
 * Marques, ordre d'affichage et sélections vivent dans catalogue.json, modifié
 * aussi par l'assistant de Romain : garder ce fichier en données pures. Son
 * contenu est contrôlé par check:brands avant chaque build.
 */
export const tendanceSlugs: readonly string[] = catalogue.tendances;

export const brands: Brand[] = (catalogue.marques as Brand[]).map((brand) =>
  tendanceSlugs.includes(brand.slug)
    ? { ...brand, categories: [...brand.categories, "tendance"] }
    : brand
);

function pickBrands(slugs: readonly string[]): Brand[] {
  return slugs
    .map((slug) => brands.find((b) => b.slug === slug))
    .filter((b): b is Brand => Boolean(b));
}

/** « Tendances du moment » sur /marques, dans l'ordre choisi. */
export const tendances = pickBrands(tendanceSlugs);

/** Les quatre maisons de la page d'accueil, dans l'ordre choisi. */
export const accueil = pickBrands(catalogue.accueil);
