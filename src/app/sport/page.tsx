import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import { DOCTOLIB_URL } from "@/components/BookingCta";
import { brands, getUnivers } from "@/app/marques/brands-data";
import UniversBrandCard from "@/app/marques/UniversBrandCard";

const PAGE_URL = "https://www.optiquequeuleu.com/sport";
const HERO_IMAGE = "/images/produits/bolle-icarus.webp";
const HERO_ALT = "Cycliste portant des lunettes de sport Bollé";

// Libellé et accroche : univers « Sport & performance » du plan 2026-2027
// (section 5), tels que définis dans brands-data.ts.
const univers = getUnivers("sport-performance");

// Les marques viennent des données : changer l'univers d'une marque dans
// brands-data.ts la fait apparaître ou disparaître ici.
const sportBrands = brands.filter((b) => b.univers === "sport-performance");

// Texte rédigé par nous (à valider par Romain) : description, openGraph et
// twitter ci-dessous.
const DESCRIPTION =
  "Lunettes de sport chez Optique Queuleu, opticien indépendant à Metz : équipements adaptés aux pratiques sportives et aux besoins techniques.";

export const metadata: Metadata = {
  title: "Lunettes de sport à Metz",
  description: DESCRIPTION,
  openGraph: {
    title: "Lunettes de sport à Metz | Optique Queuleu",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Optique Queuleu",
    locale: "fr_FR",
    type: "website",
    images: [{ url: HERO_IMAGE, width: 2000, height: 1174, alt: HERO_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lunettes de sport à Metz | Optique Queuleu",
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
};

export default function SportPage() {
  return (
    <>
      <PageHero
        title={univers.label}
        intro={univers.tagline}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Sport" }]}
        image={{ src: HERO_IMAGE, alt: HERO_ALT }}
      >
        <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Prendre rendez-vous
        </a>
      </PageHero>

      {/* Marques de l'univers sport-performance */}
      <section id="marques" className="scroll-mt-24" aria-labelledby="marques-heading">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionTitle id="marques-heading">Nos marques de sport</SectionTitle>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {sportBrands.map((brand) => (
              <li key={brand.slug}>
                <UniversBrandCard brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RdvBand title="Une correction pour votre sport">
        <p>
          Parlez-nous de votre pratique&nbsp;: nous regardons ensemble{" "}
          <Link href="/verres">les verres</Link> adaptés, après un{" "}
          <Link href="/bilan-vision-zeiss">Bilan Vision ZEISS</Link>.
        </p>
      </RdvBand>
    </>
  );
}
