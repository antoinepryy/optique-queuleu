import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import { DOCTOLIB_URL } from "@/components/BookingCta";
import { brands } from "@/app/marques/brands-data";
import UniversBrandCard from "@/app/marques/UniversBrandCard";

const PAGE_URL = "https://www.optiquequeuleu.com/enfants-myopie";
const HERO_IMAGE = "/images/marques/tete-a-lunettes.webp";
const HERO_ALT = "Enfants portant des lunettes Tête à Lunettes";

// Pas d'univers enfant parmi les 5 du plan : les marques viennent de la
// catégorie « enfant » de catalogue.json. Retirer cette catégorie d'une marque
// la fait disparaître ici.
const kidsBrands = brands.filter((b) => b.categories.includes("enfant"));

// Aucune explication médicale sur la myopie ici : ni le plan 2026-2027 ni le
// site n'en contiennent. On renvoie vers l'opticien (Bilan Vision, verres, RDV).

// Texte rédigé par nous (à valider par Romain) : description, openGraph et
// twitter ci-dessous.
const DESCRIPTION =
  "Myopie de l'enfant à Metz : lunettes pour enfants et ados chez Optique Queuleu, opticien indépendant. Sa myopie évolue ? Des solutions existent, parlons-en.";

export const metadata: Metadata = {
  title: "Myopie enfant et lunettes à Metz",
  description: DESCRIPTION,
  openGraph: {
    title: "Myopie enfant et lunettes à Metz | Optique Queuleu",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Optique Queuleu",
    locale: "fr_FR",
    type: "website",
    images: [{ url: HERO_IMAGE, width: 800, height: 500, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Myopie enfant et lunettes à Metz | Optique Queuleu",
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
};

export default function EnfantsMyopiePage() {
  return (
    <>
      <PageHero
        title="La vue de vos enfants"
        intro="Des montures qu'ils ont envie de porter, comme Tête à Lunettes, Izipizi ou Julbo, et un bilan pour suivre une myopie qui évolue."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Enfants & myopie" }]}
        image={{ src: HERO_IMAGE, alt: HERO_ALT }}
      >
        <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Prendre rendez-vous
        </a>
      </PageHero>

      {/* Marques de la catégorie enfant */}
      <section id="marques" className="scroll-mt-24" aria-labelledby="marques-heading">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionTitle id="marques-heading" className="max-w-[26ch]">
            Un enfant qui aime ses lunettes les porte volontiers
          </SectionTitle>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {kidsBrands.map((brand) => (
              <li key={brand.slug}>
                <UniversBrandCard brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Myopie : renvoi vers l'opticien */}
      <section id="myopie" className="scroll-mt-24 bg-muted" aria-labelledby="myopie-heading">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <SectionTitle id="myopie-heading" className="max-w-[16ch]">
            Sa myopie évolue&nbsp;? Des solutions existent
          </SectionTitle>
          <div>
            <p className="max-w-[54ch] leading-relaxed text-muted-foreground sm:text-lg">
              Parlez-en avec votre opticien. Le Bilan Vision ZEISS permet de
              faire le point, puis de choisir des verres adaptés.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/bilan-vision-zeiss" className="btn btn-outline">
                Découvrir le Bilan Vision ZEISS
              </Link>
              <Link href="/verres" className="btn btn-outline">
                Nos verres
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RdvBand title="On regarde ça ensemble" />
    </>
  );
}
