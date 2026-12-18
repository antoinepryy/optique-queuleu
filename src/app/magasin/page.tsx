import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import ItineraryButton from "@/components/ItineraryButton";

export const metadata: Metadata = {
  title: "Magasin Optique Queuleu Metz | Opticien à Queuleu | Examen de Vue Gratuit",
  description:
    "Opticien à Metz Queuleu : examen de vue gratuit, lunettes de vue, lentilles de contact, verres fabriqués en France. Parking privé gratuit. 28 Rue de Queuleu, 57070 Metz.",
  keywords: [
    "opticien Metz",
    "opticien Queuleu",
    "magasin optique Metz",
    "examen de vue gratuit Metz",
    "lunettes Metz",
    "lentilles de contact Metz",
    "verres fabriqués en France",
    "opticien frontaliers",
    "parking privé opticien",
  ],
  openGraph: {
    title: "Magasin Optique Queuleu Metz | Opticien à Queuleu",
    description:
      "Votre opticien à Metz Queuleu : examen de vue gratuit, lunettes, lentilles, verres français. Parking privé.",
    url: "https://www.optiquequeuleu.com/magasin",
    siteName: "Optique Queuleu",
    images: [
      {
        url: "/images/boutique/facade.webp",
        width: 1200,
        height: 630,
        alt: "Façade du magasin Optique Queuleu à Metz",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Magasin Optique Queuleu Metz | Opticien à Queuleu",
    description:
      "Votre opticien à Metz Queuleu : examen de vue gratuit, lunettes, lentilles, verres français.",
    images: ["/images/boutique/facade.webp"],
  },
};

const avantages = [
  "Examen de vue gratuit",
  "Opticien à domicile",
  "Conseils personnalisés",
  "Prêt de montures, pour les essayer chez vous",
  "Rendez-vous adaptés aux travailleurs frontaliers",
  "Paiement en 3 fois sans frais",
  "Deuxième paire à partir de 1 €",
  "Tiers payant et partenaires mutuelles",
  "Équipement de sport",
  "Verres fabriqués en France",
  "Produits certifiés",
  "Garantie adaptation",
];

export default function MagasinPage() {
  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Optician",
            name: "Optique Queuleu",
            image: "https://www.optiquequeuleu.com/images/boutique/facade.webp",
            address: {
              "@type": "PostalAddress",
              streetAddress: "28 Rue de Queuleu",
              addressLocality: "Metz",
              postalCode: "57070",
              addressCountry: "FR",
            },
            telephone: "+33387373036",
            openingHours: [
              "Mo 14:00-19:00",
              "Tu-Fr 09:00-12:00,14:00-19:00",
              "Sa 09:00-12:00,14:00-18:00",
            ],
            geo: {
              "@type": "GeoCoordinates",
              latitude: 49.0953,
              longitude: 6.1977,
            },
            url: "https://www.optiquequeuleu.com",
            priceRange: "€€",
            hasMap: "https://www.google.com/maps/place/Optique+Queuleu",
            amenityFeature: [
              {
                "@type": "LocationFeatureSpecification",
                name: "Parking privé gratuit",
                value: true,
              },
              {
                "@type": "LocationFeatureSpecification",
                name: "Examen de vue gratuit",
                value: true,
              },
            ],
          }),
        }}
      />

      <PageHero
        title="Le magasin, 28 rue de Queuleu"
        intro="Lunettes de vue, solaires et lentilles, avec un parking privé gratuit à ouverture automatique."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Magasin" }]}
        image={{
          src: "/images/boutique/contact.webp",
          alt: "Vitrine du magasin Optique Queuleu, 28 rue de Queuleu à Metz",
        }}
        imageClassName="object-[35%_30%]"
      >
        <ItineraryButton className="!border-white/50 !text-white hover:!border-white hover:!bg-white/10" />
      </PageHero>

      {/* Presentation */}
      <section aria-labelledby="presentation-heading">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <SectionTitle id="presentation-heading">Un opticien de quartier, à Queuleu</SectionTitle>
            <div className="max-w-[62ch] space-y-4 leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Que vous cherchiez des <Link href="/marques" className="link">lunettes de vue</Link>,
                des <Link href="/lentilles" className="link">lentilles de contact</Link> ou
                des lunettes de soleil, notre équipe vous guide à chaque étape,
                parmi des montures de créateurs et
                des <Link href="/verres" className="link">verres fabriqués en France</Link>.
              </p>
              <p>
                Le rendez-vous se prend sur Doctolib&nbsp;: vous choisissez un motif
                de consultation, une date et un horaire.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-[7fr_5fr]">
            <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
              <Image
                src="/images/boutique/magasin.webp"
                alt="Intérieur du magasin Optique Queuleu à Metz : tables de conseil et murs de montures"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm lg:aspect-auto">
                <Image
                  src="/images/boutique/interieur-3.webp"
                  alt="Présentoirs de montures chez Optique Queuleu à Metz"
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm lg:aspect-auto">
                <Image
                  src="/images/boutique/optique.webp"
                  alt="Enseigne et vitrine d'Optique Queuleu éclairées le soir"
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Avantages */}
      <section className="bg-muted" aria-labelledby="avantages-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
          <SectionTitle id="avantages-heading">Ce que vous trouvez chez nous</SectionTitle>
          <ul className="grid sm:grid-cols-2 sm:gap-x-10">
            {avantages.map((avantage) => (
              <li key={avantage} className="border-t border-[#c3ced7] py-3.5 font-medium text-ink">
                {avantage}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Parking */}
      <section aria-labelledby="parking-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16 lg:px-8">
          <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
            <Image
              src="/images/boutique/parking.webp"
              alt="Entrée du parking privé d'Optique Queuleu à Metz"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle id="parking-heading">Parking privé gratuit</SectionTitle>
            <p className="mt-5 max-w-[50ch] leading-relaxed text-muted-foreground sm:text-lg">
              Avancez jusqu&apos;à la porte de garage&nbsp;: l&apos;ouverture est
              automatique.
            </p>
            <ItineraryButton className="mt-7" />
          </div>
        </div>
      </section>

      <RdvBand title="Examen de vue gratuit, sur rendez-vous">
        <p>
          Choisissez votre créneau sur Doctolib. Une question avant de venir&nbsp;?{" "}
          <Link href="/contact">Écrivez-nous</Link>.
        </p>
      </RdvBand>
    </>
  );
}
