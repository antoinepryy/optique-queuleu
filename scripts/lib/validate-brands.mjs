/**
 * Valide la cohérence entre le catalogue de marques et les fiches détaillées.
 * @param {{ brands: Array<{slug: string, image: string|null, heroImage?: string|null}>,
 *           details: Record<string, object>,
 *           imageExists: (src: string) => boolean }} input
 * @returns {string[]} liste d'erreurs lisibles, vide si tout est valide
 */
export function validateBrandDetails({ brands, details, imageExists }) {
  const errors = [];
  const knownSlugs = new Set(brands.map((b) => b.slug));

  for (const [key, detail] of Object.entries(details)) {
    if (key !== detail.slug) {
      errors.push(`${key} : la clé ne correspond pas à detail.slug ("${detail.slug}")`);
    }
    if (!knownSlugs.has(detail.slug)) {
      errors.push(`${detail.slug} : slug absent de catalogue.json`);
    }
    if (!Array.isArray(detail.story) || detail.story.length === 0) {
      errors.push(`${detail.slug} : story vide`);
    }
    if (!detail.tagline || detail.tagline.trim() === "") {
      errors.push(`${detail.slug} : tagline vide ou absente`);
    }
    if (!Array.isArray(detail.sources) || detail.sources.length === 0) {
      errors.push(`${detail.slug} : aucune source renseignée`);
    }
    const modelImages = (detail.models ?? []).map((model) => model.image).filter(Boolean);
    for (const image of [...(detail.gallery ?? []), ...modelImages]) {
      if (!image.src || !imageExists(image.src)) {
        errors.push(`${detail.slug} : image introuvable ${image.src}`);
      }
      if (!image.alt?.trim()) {
        errors.push(`${detail.slug} : alt manquant pour ${image.src}`);
      }
    }
  }

  for (const brand of brands) {
    for (const src of [brand.image, brand.heroImage, brand.homeImage]) {
      if (src && !imageExists(src)) {
        errors.push(`${brand.slug} : image introuvable ${src}`);
      }
    }
  }

  return errors;
}

/**
 * Vérifie que chaque marque du catalogue porte un univers parmi les valeurs autorisées.
 * @param {Array<{slug: string, univers?: string}>} brands
 * @param {readonly string[]} allowedUnivers les identifiants d'univers valides
 * @returns {string[]} liste d'erreurs lisibles, vide si tout est valide
 */
export function validateBrandUnivers(brands, allowedUnivers) {
  const allowed = new Set(allowedUnivers);
  const errors = [];
  for (const brand of brands) {
    if (brand.univers === undefined || brand.univers === null || brand.univers === "") {
      errors.push(`${brand.slug} : univers absent (attendu : ${[...allowed].join(", ")})`);
    } else if (!allowed.has(brand.univers)) {
      errors.push(`${brand.slug} : univers inconnu "${brand.univers}" (attendu : ${[...allowed].join(", ")})`);
    }
  }
  return errors;
}

/**
 * Contrôle catalogue.json, que l'assistant de Romain modifie sans relecture : un
 * contenu incohérent doit faire échouer le build plutôt qu'arriver en ligne.
 * @param {{tendances: string[], accueil: string[], marques: Array<object>}} catalogue
 * @param {readonly string[]} allowedCategories catégories saisissables
 * @returns {string[]} liste d'erreurs lisibles, vide si tout est valide
 */
export function validateCatalogue({ tendances, accueil, marques }, allowedCategories) {
  const errors = [];
  const bySlug = new Map();

  for (const brand of marques) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(brand.slug ?? "")) {
      errors.push(`${brand.slug} : slug invalide`);
    } else if (bySlug.has(brand.slug)) {
      errors.push(`${brand.slug} : slug en double`);
    }
    bySlug.set(brand.slug, brand);
    if (!brand.name?.trim() || !brand.country?.trim()) {
      errors.push(`${brand.slug} : nom ou pays absent`);
    }
    for (const category of brand.categories ?? []) {
      if (!allowedCategories.includes(category)) {
        errors.push(`${brand.slug} : catégorie non autorisée "${category}"`);
      }
    }
    // Ces textes finissent dans des balises <script> JSON-LD : pas de chevron.
    if (/[<>]/.test(JSON.stringify(brand))) {
      errors.push(`${brand.slug} : caractère < ou > interdit`);
    }
  }

  for (const [nom, slugs] of Object.entries({ tendances, accueil })) {
    if (slugs.length === 0) errors.push(`${nom} : sélection vide`);
    if (new Set(slugs).size !== slugs.length) errors.push(`${nom} : marque en double`);
    for (const slug of slugs) {
      if (!bySlug.has(slug)) errors.push(`${nom} : marque inconnue "${slug}"`);
    }
  }

  if (accueil.length !== 4) {
    errors.push(`accueil : 4 marques attendues, ${accueil.length} trouvée(s)`);
  }
  for (const slug of accueil) {
    const brand = bySlug.get(slug);
    if (brand && !brand.homeImage && !brand.heroImage) {
      errors.push(`accueil : ${slug} : photo absente`);
    }
  }

  return errors;
}
