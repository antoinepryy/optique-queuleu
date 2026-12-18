import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import { DOCTOLIB_URL } from "@/components/BookingCta";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Vision Minute Metz | Monture de Remplacement en 15 Minutes | OOMADE",
  description:
    "Monture cassée à Metz ? Vision Minute par OOMADE : impression 3D de lunettes de remplacement en 15 minutes chrono. Service gratuit, écologique, primé au Silmo d'Or 2024, chez Optique Queuleu.",
  keywords: [
    "vision minute metz",
    "monture remplacement rapide",
    "impression 3D lunettes",
    "OOMADE metz",
    "oomade impression 3D",
    "silmo d'or 2024",
    "lunettes 15 minutes",
    "monture cassée urgence",
    "opticien express metz",
    "réparation lunettes rapide",
  ],
  openGraph: {
    title: "Vision Minute Metz | Monture en 15 Minutes | OOMADE",
    description:
      "Monture cassée ? Repartez en 15 minutes avec une monture imprimée en 3D. Service OOMADE gratuit et écologique à Metz.",
    url: "https://www.optiquequeuleu.com/vision-minute",
    siteName: "Optique Queuleu",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/boutique/magasin.webp",
        width: 2305,
        height: 1537,
        alt: "Le magasin Optique Queuleu, 28 rue de Queuleu à Metz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vision Minute Metz | Monture en 15 Minutes",
    description:
      "Monture cassée ? Impression 3D en 15 minutes chez Optique Queuleu.",
    images: ["/images/boutique/magasin.webp"],
  },
};

const etapes = [
  {
    titre: "Mesure de vos verres",
    description:
      "L'opticien récupère vos verres et relève leurs dimensions exactes avec le logiciel OOMADE, qui génère le modèle 3D de la monture.",
  },
  {
    titre: "Impression 3D",
    description:
      "La monture est imprimée au magasin, en quelques minutes, dans un matériau bio-sourcé (amidon de maïs) recyclable jusqu'à 5 fois.",
  },
  {
    titre: "Montage",
    description:
      "L'opticien monte vos verres sur la nouvelle monture. Vous repartez avec vos lunettes en 15 minutes maximum.",
  },
];

const casUsage = [
  "Votre monture s'est cassée",
  "Une branche a cédé",
  "Vous partez en voyage et vos lunettes lâchent au dernier moment",
  "Vous avez un examen, un entretien ou un mariage",
];

export default function VisionMinutePage() {
  return (
    <>
      {/* JSON-LD Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Vision Minute OOMADE",
            "description": "Service d'impression 3D de montures de remplacement en 15 minutes. Gratuit, rapide et écologique.",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Optique Queuleu",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "28 Rue de Queuleu",
                "addressLocality": "Metz",
                "postalCode": "57070",
                "addressCountry": "FR",
              },
              "telephone": "+33387373036",
              "url": "https://www.optiquequeuleu.com",
            },
            "serviceType": "Réparation express de lunettes",
            "award": "Silmo d'Or 2024 - Innovation Technologique",
            "areaServed": {
              "@type": "City",
              "name": "Metz",
            },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "EUR",
              "description": "Service gratuit de remplacement de monture par impression 3D",
            },
            "duration": "PT15M",
            "availableChannel": {
              "@type": "ServiceChannel",
              "serviceUrl": "https://www.doctolib.fr/opticien/metz/optique-queuleu",
            },
          }),
        }}
      />

      <PageHero
        title={<>Votre monture a cassé&nbsp;? Vous repartez équipé dans le quart d&apos;heure</>}
        intro="Nous imprimons en 3D, au magasin, une monture provisoire à vos mesures et nous y montons vos verres. Elle vous dépanne jusqu'à 30 jours, gratuitement."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Vision Minute" }]}
        image={{ src: "/images/boutique/interieur-1.webp", alt: "Murs de montures dans le magasin Optique Queuleu à Metz" }}
      >
        <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Prendre rendez-vous
        </a>
        <a href="tel:+33387373036" className="btn btn-ghost" aria-label="Appeler Optique Queuleu au 03 87 37 30 36">
          03 87 37 30 36
        </a>
      </PageHero>

      <section aria-labelledby="process-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle id="process-heading">Le temps d&apos;un café</SectionTitle>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-muted-foreground">
              La monture imprimée vous permet de voir clair en attendant la
              réparation ou le remplacement de la vôtre. Le service est
              entièrement gratuit.
            </p>
          </div>
          <ol className="border-t border-line">
            {etapes.map((etape, i) => (
              <li key={etape.titre} className="grid grid-cols-[2.25rem_1fr] gap-x-3 gap-y-2 border-b border-line py-6 lg:grid-cols-[2.25rem_4fr_7fr]">
                <span className="pt-0.5 tabular-nums text-muted-foreground" aria-hidden="true">{i + 1}</span>
                <h3 className="text-lg font-semibold leading-snug text-ink sm:text-xl">
                  {etape.titre}
                </h3>
                <p className="col-start-2 leading-relaxed text-muted-foreground lg:col-start-3">{etape.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-muted" aria-labelledby="usecases-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <SectionTitle id="usecases-heading">C&apos;est pour vous si</SectionTitle>
          <ul className="space-y-3 text-xl font-medium leading-snug text-ink sm:text-2xl">
            {casUsage.map((cas) => (
              <li key={cas} className="max-w-[34ch]">{cas}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div>
            <Image
              src="/images/marques/oomade.webp"
              alt="OOMADE"
              width={400}
              height={80}
              className="h-auto w-48"
            />
            <SectionTitle id="story-heading" className="mt-8">Une technologie française</SectionTitle>
          </div>
          <div className="max-w-[64ch] space-y-4 leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Vision Minute repose sur OOMADE, créée en 2022 par Michel Hodzaj et
              Paul-Éric Robert, qui cumulent plus de 40 ans d&apos;expérience dans
              les télécommunications et l&apos;optique. Leur idée&nbsp;: remplacer les
              tubes de résine et les jours d&apos;attente par l&apos;impression 3D.
            </p>
            <p>
              Récompensée par le Silmo d&apos;Or 2024 dans la catégorie innovation
              technologique et développée en partenariat avec{" "}
              <Link href="/verres" className="link">ZEISS</Link>, elle équipe plus
              de 130 magasins en France.
            </p>
          </div>
        </div>
      </section>

      <RdvBand title="Monture cassée&nbsp;?">
        <p>
          Prenez rendez-vous ou passez directement au{" "}
          <Link href="/magasin">magasin</Link>, avec vos verres.
        </p>
      </RdvBand>
    </>
  );
}
