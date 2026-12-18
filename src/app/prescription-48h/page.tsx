import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import { DOCTOLIB_URL } from "@/components/BookingCta";

export const metadata: Metadata = {
  title:
    "Prescription Lunettes Lentilles en 48h Metz | Ordonnance sans Ophtalmo",
  description:
    "Obtenez votre ordonnance lunettes et lentilles en 48h chez Optique Queuleu Metz. Bilan visuel complet en magasin, transmission à un ophtalmologiste par télé-expertise. Remboursement Sécu + mutuelle.",
  keywords: [
    "prescription 48h metz",
    "ordonnance lunettes rapide",
    "ordonnance sans ophtalmo",
    "tele-expertise ophtalmologique",
    "bilan visuel metz",
    "ordonnance lentilles 48h",
    "opticien metz prescription",
    "examen de vue metz",
  ],
  openGraph: {
    title: "Prescription Lunettes & Lentilles en 48h | Optique Queuleu Metz",
    description:
      "Ordonnance en 48h par télé-expertise ophtalmologique. Bilan visuel complet en magasin, ordonnance officielle remboursée.",
    url: "https://www.optiquequeuleu.com/prescription-48h",
    siteName: "Optique Queuleu",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "https://www.optiquequeuleu.com/images/boutique/prescription.webp",
        width: 1200,
        height: 630,
        alt: "Bilan visuel chez Optique Queuleu Metz - Prescription en 48h",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prescription Lunettes & Lentilles en 48h | Optique Queuleu Metz",
    description:
      "Ordonnance en 48h par télé-expertise. Bilan visuel complet chez votre opticien à Metz.",
    images: ["/images/boutique/prescription.webp"],
  },
};

const etapes = [
  {
    titre: "Bilan visuel en magasin",
    duree: "20 à 30 minutes",
    description:
      "Votre opticien diplômé réalise un bilan visuel complet : questionnaire médical, réfraction objective (autoréfractomètre), réfraction subjective (tests de vue) et vérification de la vision binoculaire.",
  },
  {
    titre: "Transmission sécurisée",
    duree: "immédiate",
    description:
      "Les données de votre bilan sont cryptées et transmises à un ophtalmologiste, pour analyse à distance, via une plateforme certifiée HDS (Hébergement de Données de Santé).",
  },
  {
    titre: "Ordonnance",
    duree: "sous 48 h ouvrées",
    description:
      "L'ophtalmologiste analyse vos résultats et délivre (ou non) une ordonnance officielle, valable pour lunettes et lentilles et remboursée par la Sécurité sociale et votre mutuelle.",
  },
];

const limites = [
  {
    titre: "Correction de la vue uniquement",
    description:
      "Ce service est destiné aux besoins réfractifs (correction de la vue). Il ne remplace pas une consultation ophtalmologique complète en cas de pathologie oculaire suspectée.",
  },
  {
    titre: "L'ophtalmologiste peut refuser",
    description:
      "Il peut refuser de délivrer une ordonnance s'il estime qu'un examen physique en cabinet est nécessaire pour votre santé oculaire.",
  },
  {
    titre: "Un suivi régulier reste recommandé",
    description:
      "Pour un bilan de santé oculaire complet, consultez régulièrement un ophtalmologiste, en complément de ce service de télé-expertise.",
  },
];

export default function Prescription48hPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Prescription lunettes et lentilles en 48h par télé-expertise",
    description:
      "Service de télé-expertise ophtalmologique : bilan visuel complet en magasin par opticien diplômé, transmission sécurisée a un ophtalmologiste, ordonnance officielle délivrée sous 48h ouvrées.",
    provider: {
      "@type": "LocalBusiness",
      name: "Optique Queuleu",
      address: {
        "@type": "PostalAddress",
        streetAddress: "28 Rue de Queuleu",
        addressLocality: "Metz",
        postalCode: "57070",
        addressCountry: "FR",
      },
      telephone: "+33387373036",
      url: "https://www.optiquequeuleu.com",
    },
    serviceType: "Télé-expertise ophtalmologique",
    areaServed: {
      "@type": "City",
      name: "Metz",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl:
        "https://www.doctolib.fr/opticien/metz/optique-queuleu",
    },
    termsOfService:
      "Ordonnance délivrée sous 48h ouvrées après validation par un ophtalmologiste. Remboursement Sécurité sociale et mutuelle.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHero
        title="Une ordonnance pour vos lunettes en 48 h, sans attendre l'ophtalmo"
        intro="Le bilan visuel dure 20 à 30 minutes au magasin. Un ophtalmologiste analyse vos résultats à distance et décide de délivrer l'ordonnance sous 48 heures ouvrées."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Prescription 48h" }]}
        image={{ src: "/images/boutique/magasin.webp", alt: "Espace de conseil du magasin Optique Queuleu à Metz" }}
      >
        <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Prendre rendez-vous
        </a>
      </PageHero>

      <section aria-labelledby="process-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle id="process-heading">Comment ça marche</SectionTitle>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-muted-foreground">
              Quand un rendez-vous chez l&apos;ophtalmologiste demande plusieurs
              mois, la télé-expertise permet d&apos;obtenir une ordonnance sans
              quitter Metz, pour{" "}
              <Link href="/marques" className="link">vos lunettes</Link> comme pour{" "}
              <Link href="/lentilles" className="link">vos lentilles</Link>.
            </p>
          </div>
          <ol className="border-t border-line">
            {etapes.map((etape, i) => (
              <li key={etape.titre} className="grid grid-cols-[2.25rem_1fr] gap-x-3 gap-y-2 border-b border-line py-6 lg:grid-cols-[2.25rem_4fr_7fr]">
                <span className="pt-0.5 tabular-nums text-muted-foreground" aria-hidden="true">{i + 1}</span>
                <h3 className="text-lg font-semibold leading-snug text-ink sm:text-xl">
                  {etape.titre}
                  <span className="mt-1 block text-[0.9375rem] font-normal text-muted-foreground">{etape.duree}</span>
                </h3>
                <p className="col-start-2 leading-relaxed text-muted-foreground lg:col-start-3">{etape.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-muted" aria-labelledby="limits-heading">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionTitle id="limits-heading">À savoir avant de venir</SectionTitle>
          <dl className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {limites.map((limite) => (
              <div key={limite.titre} className="border-t-2 border-ink pt-4">
                <dt className="text-lg font-semibold leading-snug text-ink">{limite.titre}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{limite.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RdvBand title="Besoin d'une ordonnance&nbsp;?">
        <p>
          Prenez rendez-vous pour votre bilan visuel. Une fois
          l&apos;ordonnance obtenue, nous vous aidons à choisir{" "}
          <Link href="/verres">vos verres</Link> et votre monture.
        </p>
      </RdvBand>
    </>
  );
}
