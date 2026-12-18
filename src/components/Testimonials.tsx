import { frTypo } from "@/lib/typo";
import SectionTitle from "@/components/SectionTitle";
import { GOOGLE_REVIEWS_URL } from "@/lib/social";


const reviews = [
  {
    name: "Tony",
    rating: 5,
    text: "Excellente boutique ! Le personnel est à la fois agréable et de très bon conseil. On y trouve de superbes lunettes, difficiles à dénicher chez d'autres opticiens.",
    date: "Il y a 5 mois",
  },
  {
    name: "Quentin M.",
    rating: 5,
    text: "Je recommande vivement Romain pour son professionnalisme et son accueil chaleureux ! Il prend le temps d'écouter ses clients et de conseiller les meilleures options adaptées à leurs besoins.",
    date: "Il y a 1 an",
  },
  {
    name: "Noémie S.",
    rating: 5,
    text: "Un grand merci à Romain, à Eric et plus généralement à l'ensemble de cette super équipe pour leur avis, accompagnement et professionnalisme dans le choix de cette première monture !",
    date: "Il y a 1 an",
  },
  {
    name: "Morgane P.",
    rating: 5,
    text: "Cliente depuis plusieurs années je recommande Optique Queuleu à 100%. Service et conseil de qualité. Très beau choix de monture et avec des marques que l'on ne trouve pas partout.",
    date: "Il y a 1 an",
  },
  {
    name: "Quentin K.",
    rating: 5,
    text: "Boutique avec un large choix de montures variées et originales. L'équipe est au petit soin avec sa clientèle et est surtout d'excellent conseil. Je recommande très chaudement !",
    date: "Il y a 1 an",
  },
  {
    name: "Sarah G.",
    rating: 5,
    text: "Optique Queuleu bénéficie d'une équipe à la fois compétente et chaleureuse. J'ai choisi mes nouvelles montures avec plaisir, grâce à leur large sélection. Au plaisir de revenir !",
    date: "Il y a 1 an",
  },
];

const AVERAGE_RATING = 4.8;
const TOTAL_REVIEWS = 62;

// `dataBlock` pose un attribut data-block sur la <section> (ordre des blocs de
// l'accueil vérifiable dans le DOM).
export default function Testimonials({ dataBlock }: { dataBlock?: string } = {}) {
  const aggregateRatingSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Optique Queuleu",
    address: {
      "@type": "PostalAddress",
      streetAddress: "28 Rue de Queuleu",
      addressLocality: "Metz",
      postalCode: "57070",
      addressCountry: "FR",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: AVERAGE_RATING.toString(),
      bestRating: "5",
      worstRating: "1",
      reviewCount: TOTAL_REVIEWS.toString(),
    },
  };

  const [lead, ...others] = reviews;

  return (
    <section data-block={dataBlock} className="bg-muted" aria-labelledby="testimonials-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aggregateRatingSchema),
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
          <SectionTitle id="testimonials-heading">Ce que disent nos clients</SectionTitle>
          <p className="text-muted-foreground">
            <strong className="font-semibold text-ink">
              {AVERAGE_RATING.toLocaleString("fr-FR")} sur 5
            </strong>{" "}
            sur {TOTAL_REVIEWS} avis Google.{" "}
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="link">
              Lire tous les avis
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-[5fr_7fr]">
          <figure>
            <blockquote className="text-xl font-medium leading-snug text-ink sm:text-2xl">
              «&nbsp;{frTypo(lead.text)}&nbsp;»
            </blockquote>
            <figcaption className="mt-5 text-sm text-muted-foreground">
              <span className="font-semibold text-ink">{lead.name}</span>, {lead.date.toLowerCase()}
            </figcaption>
          </figure>

          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {others.map((review) => (
              <li key={review.name}>
                <figure>
                  <blockquote className="text-[0.9375rem] leading-relaxed text-foreground">
                    «&nbsp;{frTypo(review.text)}&nbsp;»
                  </blockquote>
                  <figcaption className="mt-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-ink">{review.name}</span>, {review.date.toLowerCase()}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
