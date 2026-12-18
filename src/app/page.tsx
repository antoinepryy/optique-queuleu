import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SectionTitle from "@/components/SectionTitle";
import Testimonials from "@/components/Testimonials";
import ItineraryButton from "@/components/ItineraryButton";
import { INSTAGRAM_URL, FACEBOOK_URL } from "@/lib/social";
import { DOCTOLIB_URL } from "@/components/BookingCta";
import { VISUCORE_PHOTO } from "@/lib/visuals";
import { brands, type Brand } from "@/app/marques/brands-data";

// Textes rédigés par nous (à valider par Romain) : title, description,
// openGraph et twitter, construits sur la promesse du plan 2026-2027.
const HOME_TITLE = "Opticien indépendant à Metz | Optique Queuleu";
const HOME_DESCRIPTION =
  "Optique Queuleu, opticien indépendant à Metz. Voir mieux. Choisir autrement. Belles lunettes, expertise visuelle et technologie ZEISS. Rendez-vous sur Doctolib.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    "opticien Metz",
    "opticien indépendant Metz",
    "opticien Queuleu",
    "lunettes créateurs Metz",
    "Bilan Vision ZEISS Metz",
    "verres ZEISS Metz",
    "lunettes de vue Metz",
    "lunettes de soleil Metz",
    "lunettes de sport Metz",
    "myopie enfant Metz",
    "lentilles de contact Metz",
    "opticien parking privé Metz",
    "Doctolib opticien Metz",
  ],
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: "website",
    locale: "fr_FR",
    url: "https://www.optiquequeuleu.com",
    siteName: "Optique Queuleu",
    images: [
      {
        url: "https://www.optiquequeuleu.com/images/boutique/facade.webp",
        width: 1200,
        height: 630,
        alt: "Façade de la boutique Optique Queuleu à Metz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["https://www.optiquequeuleu.com/images/boutique/facade.webp"],
  },
};

// Bloc 2 : quelques maisons citées dans le plan 2026-2027, lues depuis le
// catalogue (brands-data.ts) pour garder le logo et le lien de la fiche à jour.
const maisonsSlugs = [
  "veronika-wildgruber",
  "orgreen",
  "clement-lunetier",
  "la-brique-et-la-violette",
];
const maisons = maisonsSlugs
  .map((slug) => brands.find((b) => b.slug === slug))
  .filter((b): b is Brand & { image: string } => Boolean(b?.image));

const bilanBenefices = [
  "Analyse précise",
  "Parcours confortable",
  "Correction affinée",
  "Explications personnalisées",
];

// Bloc 5 : les univers du plan. Sport & performance et Enfants & myopie
// pointent vers leurs pages dédiées (/sport, /enfants-myopie).
const univers: { title: string; tagline?: string; href: string; image: string; alt: string }[] = [
  {
    title: "Créateurs & acétates",
    tagline: "Pour les clients qui cherchent une monture avec du caractère.",
    href: "/marques#createurs-acetates",
    image: "/images/produits/jfrey.webp",
    alt: "Montures créateur J.F. Rey portées",
  },
  {
    title: "Design & légèreté",
    tagline: "Lignes fines, confort, titane et minimalisme.",
    href: "/marques#design-legerete",
    image: "/images/produits/modo-titanium.webp",
    alt: "Montures en titane Modo",
  },
  {
    title: "Savoir-faire français",
    tagline: "Fabrication, matière et identité.",
    href: "/marques#savoir-faire-francais",
    image: "/images/boutique/interieur-2.webp",
    alt: "Lunettes Maison Sarah Lavoine x Ateliers Roussilhe, manufacturées en France",
  },
  {
    title: "Sport & performance",
    tagline: "Équipements adaptés aux pratiques sportives et aux besoins techniques.",
    href: "/sport",
    image: "/images/produits/rudy-project.webp",
    alt: "Lunettes de sport Rudy Project",
  },
  {
    title: "Enfants & myopie",
    tagline: "Des montures qu'ils ont envie de porter, et un bilan pour suivre une myopie qui évolue.",
    href: "/enfants-myopie",
    image: "/images/marques/tete-a-lunettes.webp",
    alt: "Enfants portant des lunettes Tête à Lunettes",
  },
];

const services = [
  {
    title: "Lunettes de vue",
    description: "Des montures pour tous les styles et tous les budgets, et un opticien pour vous aider à choisir.",
    href: "/marques",
    link: "Voir les marques",
  },
  {
    title: "Verres",
    description: "Essilor, Seiko, ZEISS et Novacel, selon votre vue, vos habitudes et vos besoins.",
    href: "/verres",
    link: "Comparer les verriers",
  },
  {
    title: "Lentilles de contact",
    description: "Adaptation et suivi au magasin, et pré-commande en ligne pour vos renouvellements.",
    href: "/lentilles",
    link: "Pré-commander",
  },
  {
    title: "Examen de vue",
    description: "Un bilan visuel complet, réalisé par nos opticiens diplômés sur rendez-vous.",
    href: "/bilan-vision-zeiss",
    link: "Comment il se déroule",
  },
];

export default function Home() {
  return (
    <>
      {/* JSON-LD Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Optician",
            name: "Optique Queuleu",
            description: "Opticien à Metz spécialisé dans les lunettes de vue, lunettes de soleil, lentilles de contact et examens de vue.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "28 Rue de Queuleu",
              addressLocality: "Metz",
              postalCode: "57070",
              addressCountry: "FR",
            },
            telephone: "+33387373036",
            url: "https://www.optiquequeuleu.com",
            image: "https://www.optiquequeuleu.com/images/logo/optique-queuleu.webp",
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
            geo: {
              "@type": "GeoCoordinates",
              latitude: 49.0953,
              longitude: 6.1977,
            },
            sameAs: [
              FACEBOOK_URL,
              INSTAGRAM_URL,
              "https://www.doctolib.fr/opticien/metz/optique-queuleu",
            ],
            makesOffer: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Bilan Vision ZEISS",
                  url: "https://www.optiquequeuleu.com/bilan-vision-zeiss",
                  description:
                    "Une nouvelle expérience de mesure et de conseil avec le ZEISS VISUCORE 500.",
                },
              },
            ],
          }),
        }}
      />

      {/* ═══ Écran 1 : le magasin tel qu'il est, la promesse en dessous ═══ */}
      <section data-block="hero" className="relative pt-[4.25rem]" aria-label="Bannière d'accueil">
        <div className="relative h-[34svh] min-h-52 sm:h-[46svh] lg:h-[calc(100svh-4.25rem)] lg:max-h-[50rem] lg:min-h-[34rem]">
          <Image
            src="/images/boutique/magasin.webp"
            alt="Intérieur de la boutique Optique Queuleu à Metz"
            fill
            sizes="100vw"
            className="object-cover object-[50%_60%]"
            priority
          />
        </div>
        <div className="bg-ink px-6 py-9 text-white sm:py-12 lg:absolute lg:bottom-0 lg:left-0 lg:w-[46rem] lg:py-12 lg:pr-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] xl:w-[max(46rem,56vw)]">
          <h1 className="max-w-[17ch] text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl xl:text-[3.5rem]">
            Votre opticien indépendant, rue de Queuleu à Metz
          </h1>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-white/85 sm:text-lg">
            Romain et son équipe font votre bilan de vue et vous aident à
            choisir parmi de nombreuses marques que l&apos;on ne voit pas
            partout. Parking privé gratuit.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Prendre rendez-vous
            </a>
            <Link href="/marques" className="btn btn-ghost">
              Voir les marques
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ Bloc 2 : maisons ═══ */}
      <section data-block="maisons" aria-labelledby="maisons-heading">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <SectionTitle id="maisons-heading" className="max-w-[16ch]">
              Des lunettes que l&apos;on ne voit pas partout
            </SectionTitle>
            <p className="max-w-[58ch] leading-relaxed text-muted-foreground sm:text-lg">
              Nous sélectionnons des maisons indépendantes, des créateurs et des
              fabricants reconnus pour leur design, leur qualité et leur
              savoir-faire.{" "}
              <Link href="/marques" className="link">
                Toutes les marques
              </Link>
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 lg:mt-14 lg:grid-cols-12 lg:gap-x-6">
            {maisons.map((maison, i) => (
              <li key={maison.slug} className={["lg:col-span-5", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2"][i]}>
                <Link href={`/marques/${maison.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-muted lg:aspect-auto lg:h-[25rem]">
                    <Image
                      src={maison.image}
                      alt={`Lunettes ${maison.name}, disponibles chez Optique Queuleu à Metz`}
                      fill
                      sizes="(min-width: 1024px) 40vw, 50vw"
                      className={`object-cover ${maison.slug === "orgreen" ? "object-[12%_50%]" : ""}`}
                    />
                  </div>
                  <p className="mt-3 font-semibold text-ink underline-offset-4 group-hover:underline">{maison.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ Bloc 3 : Bilan Vision ZEISS ═══ */}
      <section data-block="bilan-vision" className="bg-ink text-white lg:grid lg:grid-cols-2" aria-labelledby="bilan-heading">
        <figure className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[38rem]">
          <Image
            src={VISUCORE_PHOTO.src}
            alt={VISUCORE_PHOTO.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[35%_50%]"
          />
          <figcaption className="absolute bottom-0 left-0 bg-ink px-2 py-1 text-xs text-white/80">
            {VISUCORE_PHOTO.credit}
          </figcaption>
        </figure>
        <div className="px-6 py-14 sm:py-20 lg:flex lg:flex-col lg:justify-center lg:px-16 xl:px-20">
          <h2 id="bilan-heading" className="heading-2 max-w-[18ch] text-white">
            Une autre façon d&apos;examiner votre vision
          </h2>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-white/85 sm:text-lg">
            Dans notre espace de réfraction, le nouvel équipement ZEISS VISUCORE
            500 offre une nouvelle expérience de mesure et de conseil.
          </p>
          <ul className="mt-8 max-w-md divide-y divide-white/20 border-y border-white/20">
            {bilanBenefices.map((benefice) => (
              <li key={benefice} className="py-3 font-medium">
                {benefice}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Link href="/bilan-vision-zeiss" className="btn btn-light">
              Découvrir le Bilan Vision ZEISS
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ Bloc 4 : un opticien qui prend le temps ═══ */}
      <section data-block="prendre-le-temps" aria-labelledby="temps-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-20 lg:px-8">
          <div>
            <SectionTitle id="temps-heading">Un opticien qui prend le temps</SectionTitle>
            <p className="mt-5 max-w-[60ch] leading-relaxed text-muted-foreground sm:text-lg">
              Le choix de vos lunettes tient compte de vos habitudes, de votre
              travail, de vos écrans, de la conduite, du sport, de votre style et
              de vos besoins visuels.
            </p>
            <p className="mt-6">
              <Link href="/notre-approche" className="link">
                Notre approche, étape par étape
              </Link>
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src="/images/boutique/interieur-3.webp"
              alt="Présentoirs de montures dans la boutique Optique Queuleu à Metz"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ═══ Bloc 5 : les univers ═══ */}
      <section data-block="univers" aria-labelledby="univers-heading">
        <div className="mx-auto max-w-7xl px-6 pb-16 sm:pb-24 lg:px-8">
          <SectionTitle id="univers-heading">Les univers Optique Queuleu</SectionTitle>
          <ul className="mt-8 border-t border-line lg:mt-10">
            {univers.map((u) => (
              <li key={u.title} className="border-b border-line">
                <Link
                  href={u.href}
                  className="group grid grid-cols-[6.5rem_1fr] items-center gap-5 py-4 sm:grid-cols-[12rem_1fr] sm:gap-8 lg:grid-cols-[15rem_5fr_6fr] lg:gap-12"
                >
                  <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-muted">
                    <Image src={u.image} alt={u.alt} fill sizes="(min-width: 1024px) 15rem, 12rem" className="object-cover" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink underline-offset-[6px] group-hover:underline sm:text-2xl">
                    {u.title}
                  </h3>
                  {u.tagline && (
                    <p className="col-start-2 -mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base lg:col-start-3 lg:mt-0">
                      {u.tagline}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ═══ Bloc 6 : avis ═══ */}
      <Testimonials dataBlock="avis" />

      {/* ═══ Services (lunettes, verres, lentilles, examen) ═══ */}
      <section data-block="services" aria-labelledby="services-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div>
            <SectionTitle id="services-heading">Au magasin</SectionTitle>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-muted-foreground">
              Nous avons des accords avec les réseaux de soins Kalixa et Carte
              Blanche.
            </p>
          </div>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {services.map((service) => (
              <div key={service.title}>
                <dt className="text-lg font-semibold text-ink">{service.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">
                  {service.description}{" "}
                  <Link href={service.href} className="link whitespace-nowrap">
                    {service.link}
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══ Prescription & Vision Minute ═══ */}
      <section data-block="services-innovants" className="bg-muted" aria-labelledby="depannage-heading">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <SectionTitle id="depannage-heading">Quand c&apos;est urgent</SectionTitle>
          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-16">
            <article className="border-t-2 border-ink pt-5">
              <h3 className="text-xl font-semibold text-ink sm:text-2xl">Une ordonnance en 48&nbsp;h</h3>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-muted-foreground">
                Notre service de télé-expertise vous permet d&apos;obtenir une
                ordonnance pour vos lunettes et lentilles, validée par un
                ophtalmologiste, sous 48 heures ouvrées.{" "}
                <Link href="/prescription-48h" className="link">
                  Comment ça marche
                </Link>
              </p>
            </article>
            <article className="border-t-2 border-ink pt-5">
              <h3 className="text-xl font-semibold text-ink sm:text-2xl">Une monture cassée, refaite en 15&nbsp;minutes</h3>
              <p className="mt-3 max-w-[56ch] leading-relaxed text-muted-foreground">
                Avec Vision Minute, nous imprimons en 3D une monture provisoire à
                partir de vos verres, grâce à la technologie OOMADE.{" "}
                <Link href="/vision-minute" className="link">
                  Voir Vision Minute
                </Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ═══ Venir au magasin : adresse, horaires, parking, contact ═══ */}
      <section data-block="magasin" aria-labelledby="magasin-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="grid grid-cols-[3fr_2fr] gap-3 sm:gap-4">
            <div className="relative min-h-72 overflow-hidden rounded-sm lg:min-h-[30rem]">
              <Image
                src="/images/boutique/contact.webp"
                alt="Vitrine d'Optique Queuleu au 28 rue de Queuleu à Metz"
                fill
                sizes="(min-width: 1024px) 30vw, 60vw"
                className="object-cover object-[35%_50%]"
              />
            </div>
            <div className="relative overflow-hidden rounded-sm">
              <Image
                src="/images/boutique/parking.webp"
                alt="Entrée du parking privé gratuit d'Optique Queuleu à Metz"
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover object-[58%_50%]"
              />
            </div>
          </div>
          <div className="lg:self-center">
            <SectionTitle id="magasin-heading">28 rue de Queuleu, à Metz</SectionTitle>
            <dl className="mt-7 divide-y divide-line border-y border-line">
              <div className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold text-ink">Horaires</dt>
                <dd className="leading-relaxed text-muted-foreground">
                  Lundi 14h-19h
                  <br />
                  Mardi à vendredi 9h-12h et 14h-19h
                  <br />
                  Samedi 9h-12h et 14h-18h
                </dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold text-ink">Parking</dt>
                <dd className="leading-relaxed text-muted-foreground">
                  Privé et gratuit. Avancez jusqu&apos;à la porte de garage&nbsp;:
                  l&apos;ouverture est automatique.
                </dd>
              </div>
              <div className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold text-ink">Téléphone</dt>
                <dd>
                  <a href="tel:+33387373036" className="link">
                    03 87 37 30 36
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ItineraryButton />
              <Link href="/contact" className="link">
                Nous écrire
              </Link>
              <Link href="/magasin" className="link">
                Visiter le magasin
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
