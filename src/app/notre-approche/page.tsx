import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import { DOCTOLIB_URL } from "@/components/BookingCta";
import { TEAM_PHOTO } from "@/lib/visuals";

const PAGE_URL = "https://www.optiquequeuleu.com/notre-approche";
const OG_IMAGE = "/images/boutique/magasin.webp";

// Textes rédigés par nous (à valider par Romain) : description, openGraph et
// twitter ci-dessous, introduction du hero, première phrase de « Notre
// équipe », textes du bloc « Après l'achat ».
export const metadata: Metadata = {
  title: "Opticien à Metz : notre approche",
  description:
    "Optique Queuleu, opticien indépendant à Metz : 8 étapes pour vous accompagner, de l'écoute au suivi de vos lunettes. Notre équipe et nos engagements.",
  openGraph: {
    title: "Opticien à Metz : notre approche | Optique Queuleu",
    description:
      "Notre façon de prendre soin de votre vision, de l'écoute au suivi de vos lunettes, chez Optique Queuleu à Metz.",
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
    title: "Opticien à Metz : notre approche | Optique Queuleu",
    description:
      "Notre façon de prendre soin de votre vision, de l'écoute au suivi de vos lunettes, chez Optique Queuleu à Metz.",
    images: [OG_IMAGE],
  },
};

// Les 8 étapes, titres exacts du plan 2026-2027 (section 6). Pas de
// description inventée : seulement des liens vers des pages existantes.
const etapes: {
  titre: string;
  lien?: { href: string; label: string };
}[] = [
  { titre: "Vous écouter" },
  {
    titre: "Analyser votre vision",
    lien: { href: "/bilan-vision-zeiss", label: "Découvrir le Bilan Vision ZEISS" },
  },
  {
    titre: "Trouver votre monture",
    lien: { href: "/marques", label: "Nos collections" },
  },
  {
    titre: "Choisir vos verres",
    lien: { href: "/verres", label: "Nos verres" },
  },
  { titre: "Prendre vos mesures" },
  { titre: "Préparer vos lunettes" },
  { titre: "Les ajuster" },
  {
    titre: "Vous accompagner dans le temps",
    lien: { href: "#apres-achat", label: "Après l'achat" },
  },
];

// Engagements : uniquement des phrases déjà présentes sur le site ou dans le
// plan 2026-2027. Source indiquée pour chacun.
const engagements = [
  // src/app/magasin/page.tsx (liste des avantages)
  "Conseils personnalisés",
  // src/app/magasin/page.tsx (liste des avantages)
  "Garantie adaptation",
  // src/app/magasin/page.tsx (liste des avantages)
  "Verres fabriqués en France",
  // src/app/magasin/page.tsx (liste des avantages)
  "Tiers payant, pour simplifier vos démarches",
  // src/app/magasin/page.tsx (liste des avantages)
  "Partenaires mutuelles",
  // Plan 2026-2027, section 7 (principe de fidélisation)
  "Peu de messages, mais des messages utiles, personnels et bien ciblés.",
];

// Accompagnement après l'achat (plan 2026-2027, section 7), formulé pour le
// client. Textes rédigés par nous, à valider par Romain.
const suivi = [
  {
    moment: "Après deux semaines",
    texte:
      "Nous vérifions votre adaptation à vos nouvelles lunettes et vous proposons un réglage si nécessaire.",
  },
  {
    moment: "À 6 mois",
    texte: "Nettoyage, contrôle et ajustement de vos lunettes.",
  },
  {
    moment: "À 12 mois",
    texte:
      "Un point sur votre vision et votre équipement, lorsque cela est pertinent.",
  },
];

export default function NotreApprochePage() {
  return (
    <>
      <PageHero
        title="Notre façon de prendre soin de votre vision"
        intro="De notre premier échange au suivi de vos lunettes, voici le travail de votre opticien, étape par étape."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Notre approche" }]}
        image={{ src: OG_IMAGE, alt: "Intérieur du magasin Optique Queuleu à Metz" }}
      >
        <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Prendre rendez-vous
        </a>
      </PageHero>

      {/* L'expérience Optique Queuleu : les 8 étapes, dans l'ordre */}
      <section id="experience" className="scroll-mt-24" aria-labelledby="experience-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle id="experience-heading">De l&apos;écoute au suivi, en huit étapes</SectionTitle>
          </div>
          <ol className="border-t border-line">
            {etapes.map((etape, i) => (
              <li key={etape.titre} className="grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 border-b border-line py-5 sm:grid-cols-[2.25rem_1fr_auto]">
                <span className="tabular-nums text-muted-foreground" aria-hidden="true">{i + 1}</span>
                <h3 className="text-lg font-semibold text-ink sm:text-xl">{etape.titre}</h3>
                {etape.lien && (
                  <Link href={etape.lien.href} className="link col-start-2 mt-1 justify-self-start text-[0.9375rem] sm:col-start-3 sm:mt-0">
                    {etape.lien.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Notre équipe */}
      <section id="equipe" className="scroll-mt-24 bg-muted" aria-labelledby="equipe-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16 lg:px-8">
          <div>
            <SectionTitle id="equipe-heading">Notre équipe</SectionTitle>
            <p className="mt-5 max-w-[50ch] leading-relaxed text-muted-foreground sm:text-lg">
              Romain et l&apos;équipe vous conseillent à chaque étape. Notre
              philosophie n&apos;a pas changé&nbsp;: un accompagnement personnalisé
              pour chaque membre de la famille.
            </p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
            <Image
              src={TEAM_PHOTO.src}
              alt={TEAM_PHOTO.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Après l'achat */}
      <section id="apres-achat" className="scroll-mt-24" aria-labelledby="apres-achat-heading">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionTitle id="apres-achat-heading">Après l&apos;achat, on se revoit</SectionTitle>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {suivi.map((etape) => (
              <li key={etape.moment} className="border-t-2 border-ink pt-4">
                <h3 className="text-lg font-semibold text-ink">{etape.moment}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{etape.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Nos engagements */}
      <section id="engagements" className="scroll-mt-24" aria-labelledby="engagements-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 pb-16 sm:pb-24 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
          <SectionTitle id="engagements-heading">Nos engagements</SectionTitle>
          <ul className="border-t border-line">
            {engagements.map((engagement) => (
              <li key={engagement} className="border-b border-line py-3.5 font-medium text-ink">
                {engagement}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RdvBand>
        <p>
          Ou passez nous voir&nbsp;: <Link href="/magasin">le magasin</Link> est au 28
          rue de Queuleu, avec un parking privé gratuit.
        </p>
      </RdvBand>
    </>
  );
}
