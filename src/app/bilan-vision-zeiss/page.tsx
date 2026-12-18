import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import { DOCTOLIB_URL } from "@/components/BookingCta";
import { VISUCORE_DEVICE_PHOTO, VISUCORE_PHOTO } from "@/lib/visuals";

const PAGE_URL = "https://www.optiquequeuleu.com/bilan-vision-zeiss";
const OG_IMAGE = "/images/boutique/magasin.webp";

// Textes rédigés par nous (à valider par Romain) : description, openGraph et
// twitter ci-dessous, intro de la section « expérience », titres de section.
export const metadata: Metadata = {
  title: "Bilan Vision ZEISS à Metz",
  description:
    "Bilan Vision ZEISS à Metz chez Optique Queuleu : échange sur vos habitudes, analyse de votre vision avec le ZEISS VISUCORE 500 et conseils personnalisés.",
  openGraph: {
    title: "Bilan Vision ZEISS à Metz | Optique Queuleu",
    description:
      "Une nouvelle expérience de mesure et de conseil avec le ZEISS VISUCORE 500, chez Optique Queuleu à Metz.",
    url: PAGE_URL,
    siteName: "Optique Queuleu",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 2305,
        height: 1537,
        alt: "Intérieur du magasin Optique Queuleu à Metz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bilan Vision ZEISS à Metz | Optique Queuleu",
    description:
      "Une nouvelle expérience de mesure et de conseil avec le ZEISS VISUCORE 500, chez Optique Queuleu à Metz.",
    images: [OG_IMAGE],
  },
};

// Bénéfices en langage client (plan 2026-2027, section 3, bloc 3).
const benefices = [
  "Analyse précise",
  "Parcours confortable",
  "Correction affinée",
  "Explications personnalisées",
];

// Les 5 étapes, textes du plan 2026-2027 (section 4). Étape 04 reformulée
// à la 2e personne (« afin que vous compreniez votre vision »).
const etapes = [
  {
    titre: "Nous échangeons",
    description:
      "Habitudes visuelles, travail, écrans, conduite, sport et difficultés rencontrées.",
  },
  {
    titre: "Nous analysons votre vision",
    description:
      "Utilisation du nouvel équipement ZEISS VISUCORE 500 dans l'espace de réfraction.",
  },
  {
    titre: "Nous affinons votre correction",
    description:
      "Comparaison et ajustement selon les réponses et le confort visuel.",
  },
  {
    titre: "Nous vous expliquons",
    description:
      "Les résultats sont traduits simplement afin que vous compreniez votre vision.",
  },
  {
    titre: "Nous construisons votre équipement",
    description:
      "Choix de la monture, des verres et des traitements selon les usages réels.",
  },
];

export default function BilanVisionZeissPage() {
  return (
    <>
      <PageHero
        title="Bilan Vision ZEISS"
        intro="Votre examen se fait sur le VISUCORE 500, dans notre espace de réfraction. Nous ajustons votre correction, puis nous vous expliquons les résultats avant de choisir vos verres."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Bilan Vision ZEISS" }]}
        image={VISUCORE_PHOTO}
        imageClassName="object-[35%_50%]"
        credit={VISUCORE_PHOTO.credit}
      >
        <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Prendre rendez-vous
        </a>
      </PageHero>

      {/* Les 5 étapes */}
      <section aria-labelledby="etapes-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle id="etapes-heading">Votre bilan en cinq étapes</SectionTitle>
          </div>
          <ol className="border-t border-line">
            {etapes.map((etape, i) => (
              <li key={etape.titre} className="grid grid-cols-[2.25rem_1fr] gap-x-3 gap-y-2 border-b border-line py-6 lg:grid-cols-[2.25rem_5fr_6fr]">
                <span className="pt-0.5 tabular-nums text-muted-foreground" aria-hidden="true">{i + 1}</span>
                <h3 className="text-lg font-semibold leading-snug text-ink sm:text-xl">{etape.titre}</h3>
                <p className="col-start-2 leading-relaxed text-muted-foreground lg:col-start-3">{etape.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* L'appareil */}
      <section className="bg-muted" aria-labelledby="experience-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16 lg:px-8">
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
              <Image
                src={VISUCORE_DEVICE_PHOTO.src}
                alt={VISUCORE_DEVICE_PHOTO.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">{VISUCORE_DEVICE_PHOTO.credit}</figcaption>
          </figure>
          <div>
            <SectionTitle id="experience-heading">Ce qui change avec le VISUCORE 500</SectionTitle>
            <p className="mt-5 leading-relaxed text-muted-foreground sm:text-lg">
              Une nouvelle façon de mesurer votre vision et de vous conseiller.
            </p>
            <ul className="mt-6 border-t border-[#c3ced7]">
              {benefices.map((benefice) => (
                <li key={benefice} className="border-b border-[#c3ced7] py-3 font-medium text-ink">
                  {benefice}
                </li>
              ))}
            </ul>
            <p className="mt-7">
              <Link href="/notre-approche" className="link">Découvrir notre approche</Link>
            </p>
          </div>
        </div>
      </section>

      <RdvBand title="Votre Bilan Vision ZEISS">
        <p>
          Le Bilan Vision réalisé par votre opticien ne remplace pas une
          consultation chez l&apos;ophtalmologiste lorsqu&apos;un suivi médical
          est nécessaire.
        </p>
      </RdvBand>
    </>
  );
}
