import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import BrandsExplorer, { BrandsExplorerFromUrl } from "./BrandsExplorer";
import { brands, tendances, universList } from "./brands-data";
import UniversBrandCard from "./UniversBrandCard";
import { getBrandDetail } from "./brands-details";

const universSections = universList.map((univers) => ({
  univers,
  brands: brands.filter((b) => b.univers === univers.id),
}));

// Textes rédigés par nous (à valider par Romain) : title, description,
// openGraph et twitter (référencement local « lunettes créateurs Metz »).
const MARQUES_DESCRIPTION =
  "Lunettes de créateurs à Metz chez Optique Queuleu : plus de 50 marques choisies, pas simplement exposées, et classées en 5 univers.";

export const metadata: Metadata = {
  title: "Lunettes créateurs à Metz",
  description: MARQUES_DESCRIPTION,
  openGraph: {
    title: "Lunettes créateurs à Metz | Optique Queuleu",
    description: MARQUES_DESCRIPTION,
    type: "website",
    locale: "fr_FR",
    url: "https://www.optiquequeuleu.com/marques",
    siteName: "Optique Queuleu",
    images: [
      {
        url: "/images/verriers/bandeau-marque.webp",
        width: 1200,
        height: 630,
        alt: "Marques de lunettes de créateurs chez Optique Queuleu à Metz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lunettes créateurs à Metz | Optique Queuleu",
    description: MARQUES_DESCRIPTION,
    images: ["/images/verriers/bandeau-marque.webp"],
  },
};

export default function MarquesPage() {
  // JSON-LD structured data for trending brands
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Marques de lunettes Optique Queuleu",
    "description": "Sélection de marques de lunettes de créateurs disponibles chez Optique Queuleu à Metz",
    "numberOfItems": tendances.length,
    "itemListElement": tendances.map((brand, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Brand",
        "name": brand.name,
        "description": getBrandDetail(brand.slug)?.story?.[0] || brand.description || `Lunettes de créateur ${brand.name}`,
        "image": brand.heroImage || brand.image,
      }
    }))
  };

  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageHero
        title="De nombreuses marques, choisies une à une"
        intro="Des créateurs comme Clément Lunetier ou Veronika Wildgruber, des lunetiers français, et quelques grands noms comme Persol ou Oliver Peoples."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Marques" }]}
        image={{ src: "/images/produits/jfrey.webp", alt: "Montures créateur J.F. Rey portées" }}
      >
        <a href="#explorer" className="btn btn-light">Chercher une marque</a>
      </PageHero>

      {/* Sommaire des univers */}
      <nav aria-label="Univers de nos collections" className="border-b border-line">
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-8 gap-y-2 px-6 py-5 lg:px-8">
          <li>
            <a href="#tendances" className="font-medium text-ink underline-offset-8 hover:underline">
              Tendances
            </a>
          </li>
          {universSections.map(({ univers }) => (
            <li key={univers.id}>
              <a href={`#${univers.id}`} className="font-medium text-ink underline-offset-8 hover:underline">
                {univers.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sélection et ordre choisis par Romain (catalogue.json, `tendances`) */}
      <section id="tendances" aria-labelledby="tendances-titre" className="scroll-mt-16 border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-8">
          <SectionTitle id="tendances-titre">Tendances du moment</SectionTitle>
          <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
            {tendances.map((brand) => (
              <li key={brand.slug}>
                <UniversBrandCard brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Les 5 univers du plan : marques tirées de catalogue.json */}
      {universSections.map(({ univers, brands: universBrands }, index) => (
        <section
          key={univers.id}
          id={univers.id}
          aria-labelledby={`${univers.id}-titre`}
          className={`scroll-mt-16 ${index > 0 ? "border-t border-line" : ""}`}
        >
          <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-8">
            <div className="grid gap-2 lg:grid-cols-2 lg:items-baseline lg:gap-16">
              <SectionTitle id={`${univers.id}-titre`}>{univers.label}</SectionTitle>
              <p className="max-w-[56ch] leading-relaxed text-muted-foreground sm:text-lg">
                {univers.tagline}
                {univers.id === "sport-performance" && (
                  <>
                    {" "}
                    <Link href="/sport" className="link">Lunettes de sport à Metz</Link>
                  </>
                )}
              </p>
            </div>
            <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
              {universBrands.map((brand) => (
                <li key={brand.slug}>
                  <UniversBrandCard brand={brand} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Toutes les marques, avec recherche et filtres (D6).
          /marques?categorie=enfant#explorer ouvre l'explorateur filtré. */}
      <div id="explorer" className="scroll-mt-16">
        <Suspense fallback={<BrandsExplorer />}>
          <BrandsExplorerFromUrl />
        </Suspense>
      </div>

      <RdvBand title="Venez les essayer" label="Réserver un essayage">
        <p>
          Nous montons aussi <Link href="/verres">vos verres</Link> ZEISS,
          Essilor ou Seiko, et préparons{" "}
          <Link href="/lentilles">vos lentilles</Link>. Voir{" "}
          <Link href="/magasin">le magasin</Link>.
        </p>
      </RdvBand>
    </>
  );
}
