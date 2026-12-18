import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import ContactForm from "@/components/ContactForm";
import ItineraryButton from "@/components/ItineraryButton";

export const metadata: Metadata = {
  title: "Contact Opticien Metz - Optique Queuleu | Prendre Rendez-vous",
  description:
    "Contactez votre opticien à Metz Queuleu. Prise de rendez-vous, devis lunettes et verres, parking gratuit. Optique Queuleu : 28 rue de Queuleu, 57070 Metz. Tél : 03 87 37 30 36",
  openGraph: {
    title: "Contact Opticien Metz - Optique Queuleu",
    description:
      "Contactez votre opticien à Metz Queuleu. Prise de rendez-vous, devis lunettes et verres, parking gratuit.",
    url: "https://www.optiquequeuleu.com/contact",
    siteName: "Optique Queuleu",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/boutique/contact.webp",
        width: 1200,
        height: 630,
        alt: "Contact Optique Queuleu - Opticien Metz Queuleu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Opticien Metz - Optique Queuleu",
    description:
      "Contactez votre opticien à Metz Queuleu. Prise de rendez-vous, devis lunettes et verres, parking gratuit.",
    images: ["/images/boutique/contact.webp"],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    mainEntity: {
      "@type": "LocalBusiness",
      "@id": "https://www.optiquequeuleu.com/#business",
      name: "Optique Queuleu",
      image: "https://www.optiquequeuleu.com/images/boutique/contact.webp",
      telephone: "+33387373036",
      email: "contact@optiquequeuleu.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "28 rue de Queuleu",
        addressLocality: "Metz",
        postalCode: "57070",
        addressCountry: "FR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "49.0953",
        longitude: "6.1977",
      },
      url: "https://www.optiquequeuleu.com",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Monday",
          opens: "14:00",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "12:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "14:00",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "12:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "14:00",
          closes: "18:00",
        },
      ],
      priceRange: "€€",
      hasMap: "https://maps.google.com/?q=28+Rue+de+Queuleu,+57070+Metz",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Contact en haut de page : le formulaire visible sans défiler */}
      <section className="pb-16 pt-[5.5rem] sm:pb-24 sm:pt-28" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-5 sm:mb-8">
            <nav className="hidden text-xs text-muted-foreground sm:block" aria-label="Fil d'Ariane">
              <Link href="/" className="hover:text-foreground">
                Accueil
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-foreground">Contact</span>
            </nav>
            <h1
              id="contact-heading"
              className="text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink sm:mt-3 sm:text-5xl"
            >
              Nous contacter
            </h1>
            <p className="mt-1 text-muted-foreground sm:mt-3 sm:text-lg">
              28 rue de Queuleu, 57070 Metz ·{" "}
              <a
                href="tel:+33387373036"
                className="link whitespace-nowrap"
                aria-label="Appeler Optique Queuleu au 03 87 37 30 36"
              >
                03 87 37 30 36
              </a>
            </p>
          </div>
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-2">
            {/* Formulaire : premier sur mobile, à droite sur ordinateur */}
            <div className="lg:order-2">
              <div>
                <h2 className="mb-3 text-lg font-semibold sm:mb-5 sm:text-xl text-foreground">
                  Envoyez-nous un message
                </h2>
                <ContactForm />
              </div>
            </div>

            {/* Google Maps */}
            <div className="lg:order-1">
              <div className="overflow-hidden rounded-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2606.5!2d6.1977!3d49.0953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4794dc1b16aa5555%3A0x0!2s28+Rue+de+Queuleu%2C+57070+Metz!5e0!3m2!1sfr!2sfr!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "500px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Carte Google Maps - Optique Queuleu, 28 rue de Queuleu, 57070 Metz"
                  aria-label="Localisation Optique Queuleu sur Google Maps"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parking */}
      <section className="bg-muted" aria-labelledby="parking-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16 lg:px-8">
          <div>
            <SectionTitle id="parking-heading">Venir en voiture</SectionTitle>
            <p className="mt-5 max-w-[50ch] leading-relaxed text-muted-foreground sm:text-lg">
              Notre parking privé est gratuit. Avancez jusqu&apos;à la porte de
              garage&nbsp;: l&apos;ouverture est automatique.
            </p>
            <ItineraryButton className="mt-7" />
            <p className="mt-8 max-w-[50ch] leading-relaxed text-muted-foreground">
              Monture cassée&nbsp;? Passez directement&nbsp;:{" "}
              <Link href="/vision-minute" className="link">Vision Minute</Link>{" "}
              vous dépanne en 15 minutes.
            </p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
            <Image
              src="/images/boutique/parking.webp"
              alt="Entrée du parking privé gratuit d'Optique Queuleu"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
