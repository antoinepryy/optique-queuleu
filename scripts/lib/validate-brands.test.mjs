import test from "node:test";
import assert from "node:assert/strict";
import { validateBrandDetails, validateBrandUnivers, validateCatalogue } from "./validate-brands.mjs";

const brands = [
  { slug: "persol", image: "/images/marques/persol.webp", heroImage: null },
  { slug: "komono", image: null, heroImage: null },
];

const ok = (src) => src === "/images/marques/persol.webp" || src === "/images/marques/persol/01.webp";

test("aucune erreur sur des données valides", () => {
  const details = {
    persol: {
      slug: "persol",
      tagline: "Une accroche.",
      story: ["Un paragraphe."],
      specs: { founded: "1917" },
      sources: ["https://www.persol.com/"],
      verified: false,
    },
  };
  assert.deepEqual(validateBrandDetails({ brands, details, imageExists: ok }), []);
});

test("signale une clé qui ne correspond pas au slug", () => {
  const details = {
    persol: { slug: "persoll", tagline: "x", story: ["x"], specs: {}, sources: ["https://a.fr"], verified: false },
  };
  const errors = validateBrandDetails({ brands, details, imageExists: ok });
  assert.equal(errors.length, 2);
  assert.match(errors[0], /clé/);
  assert.match(errors[1], /absent de catalogue/);
});

test("signale un slug inconnu du catalogue", () => {
  const details = {
    inconnue: { slug: "inconnue", tagline: "x", story: ["x"], specs: {}, sources: ["https://a.fr"], verified: false },
  };
  const errors = validateBrandDetails({ brands, details, imageExists: ok });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /absent de catalogue/);
});

test("signale une story vide et des sources vides", () => {
  const details = {
    persol: { slug: "persol", story: [], tagline: "Une accroche.", specs: {}, sources: [], verified: false },
  };
  const errors = validateBrandDetails({ brands, details, imageExists: ok });
  assert.equal(errors.length, 2);
  assert.match(errors[0], /story vide/);
  assert.match(errors[1], /aucune source/);
});

test("signale une tagline absente ou vide", () => {
  const details = {
    persol: { slug: "persol", story: ["x"], specs: {}, sources: ["https://a.fr"], verified: false },
    komono: { slug: "komono", story: ["x"], tagline: "   ", specs: {}, sources: ["https://a.fr"], verified: false },
  };
  const errors = validateBrandDetails({ brands, details, imageExists: ok });
  assert.equal(errors.length, 2);
  assert.match(errors[0], /persol : tagline vide ou absente/);
  assert.match(errors[1], /komono : tagline vide ou absente/);
});

test("signale une image de galerie introuvable et un alt manquant", () => {
  const details = {
    persol: {
      slug: "persol",
      tagline: "x",
      story: ["x"],
      specs: {},
      sources: ["https://a.fr"],
      verified: false,
      gallery: [
        { src: "/images/marques/persol/01.webp", alt: "Lunettes Persol" },
        { src: "/images/marques/persol/99.webp", alt: "" },
      ],
    },
  };
  const errors = validateBrandDetails({ brands, details, imageExists: ok });
  assert.equal(errors.length, 2);
  assert.match(errors[0], /introuvable/);
  assert.match(errors[1], /alt manquant/);
});

test("accepte un modèle sans photo mais vérifie le fichier et le texte alternatif si présent", () => {
  const details = {
    persol: {
      slug: "persol", tagline: "x", story: ["x"], sources: ["https://www.persol.com/"],
      models: [
        { name: "714" },
        { name: "649 Original", image: { src: "/images/modeles/absent.webp", alt: "   " } },
      ],
    },
  };
  const errors = validateBrandDetails({ brands, details, imageExists: ok });
  assert.equal(errors.length, 2);
  assert.match(errors[0], /introuvable.*absent.webp/);
  assert.match(errors[1], /alt manquant.*absent.webp/);
});

test("signale une image du catalogue introuvable", () => {
  const brandsKo = [{ slug: "gucci", image: "/images/marques/absent.webp", heroImage: null }];
  const errors = validateBrandDetails({ brands: brandsKo, details: {}, imageExists: ok });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /gucci/);
});

const univers = [
  "createurs-acetates",
  "design-legerete",
  "savoir-faire-francais",
  "sport-performance",
  "mode-maisons",
];

test("univers : aucune erreur quand chaque marque a un univers connu", () => {
  const catalogue = [
    { slug: "persol", univers: "mode-maisons" },
    { slug: "orgreen", univers: "design-legerete" },
  ];
  assert.deepEqual(validateBrandUnivers(catalogue, univers), []);
});

test("univers : signale une marque sans univers", () => {
  const catalogue = [{ slug: "gucci" }, { slug: "persol", univers: "mode-maisons" }];
  const errors = validateBrandUnivers(catalogue, univers);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /^gucci : univers absent/);
});

test("univers : signale une valeur inconnue", () => {
  const catalogue = [{ slug: "komono", univers: "luxe" }];
  const errors = validateBrandUnivers(catalogue, univers);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /^komono : univers inconnu "luxe"/);
});

const marque = (slug, extra = {}) => ({
  slug,
  name: slug,
  country: "France",
  categories: ["createur"],
  heroImage: `/images/${slug}.webp`,
  ...extra,
});
const catalogue = (extra = {}) => ({
  tendances: ["b", "a"],
  accueil: ["a", "b", "c", "d"],
  marques: ["a", "b", "c", "d"].map((s) => marque(s)),
  ...extra,
});
const categories = ["createur", "luxe"];

test("accepte un catalogue complet", () => {
  assert.deepEqual(validateCatalogue(catalogue(), categories), []);
});

test("signale un slug en double ou mal formé", () => {
  const marques = [...catalogue().marques, marque("a"), marque("Pas Bon")];
  const errors = validateCatalogue(catalogue({ marques }), categories);
  assert.equal(errors.length, 2);
  assert.match(errors[0], /double/);
  assert.match(errors[1], /slug invalide/);
});

test("signale une sélection inconnue, en double ou vide", () => {
  assert.match(validateCatalogue(catalogue({ tendances: ["zz"] }), categories)[0], /inconnue/);
  assert.match(validateCatalogue(catalogue({ tendances: ["a", "a"] }), categories)[0], /double/);
  assert.match(validateCatalogue(catalogue({ tendances: [] }), categories)[0], /vide/);
});

test("exige quatre maisons avec photo sur l'accueil", () => {
  assert.match(validateCatalogue(catalogue({ accueil: ["a"] }), categories)[0], /4 marques/);
  const marques = catalogue().marques.map((m) => (m.slug === "c" ? { ...m, heroImage: undefined } : m));
  assert.match(validateCatalogue(catalogue({ marques }), categories)[0], /c : photo/);
});

test("refuse une catégorie inconnue et un chevron dans un texte", () => {
  const avec = (extra) => catalogue({ marques: [marque("z", extra), ...catalogue().marques] });
  assert.match(validateCatalogue(avec({ categories: ["tendance"] }), categories)[0], /catégorie/);
  assert.match(validateCatalogue(avec({ description: "a</script>" }), categories)[0], /</);
});
