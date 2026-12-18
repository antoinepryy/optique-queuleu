import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { frTypo } from "@/lib/typo";
import PageHero from "@/components/PageHero";
import { articles } from "./articles-data";

export const metadata: Metadata = {
  title: "Blog Optique Metz | Conseils Lunettes & Actualités | Optique Queuleu",
  description:
    "Découvrez les actualités, conseils et tendances lunettes sur le blog d'Optique Queuleu à Metz : nouvelles collections, innovations optiques, astuces entretien lunettes et lentilles.",
  openGraph: {
    title: "Blog Optique Metz | Conseils Lunettes & Actualités | Optique Queuleu",
    description:
      "Découvrez les actualités, conseils et tendances lunettes sur le blog d'Optique Queuleu à Metz : nouvelles collections, innovations optiques, astuces entretien lunettes et lentilles.",
    type: "website",
    locale: "fr_FR",
    url: "https://www.optiquequeuleu.com/blog",
    siteName: "Optique Queuleu",
    images: [
      {
        url: "/images/boutique/facade.webp",
        width: 1200,
        height: 630,
        alt: "Blog Optique Queuleu - Opticien à Metz",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog Optique Metz | Conseils Lunettes & Actualités | Optique Queuleu",
    description:
      "Découvrez les actualités, conseils et tendances lunettes sur le blog d'Optique Queuleu à Metz.",
    images: ["/images/boutique/facade.webp"],
  },
};

export default function BlogPage() {
  const [latest, ...older] = articles;

  // Schema.org Blog structured data
  const blogStructuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Blog Optique Queuleu",
    description:
      "Actualités, conseils et tendances lunettes de votre opticien à Metz",
    url: "https://www.optiquequeuleu.com/blog",
    publisher: {
      "@type": "LocalBusiness",
      name: "Optique Queuleu",
      image: "https://www.optiquequeuleu.com/images/boutique/facade.webp",
      address: {
        "@type": "PostalAddress",
        streetAddress: "28 Rue de Queuleu",
        addressLocality: "Metz",
        postalCode: "57070",
        addressCountry: "FR",
      },
    },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      datePublished: article.dateISO,
      description: article.excerpt,
      image: `https://www.optiquequeuleu.com${article.image}`,
      url: `https://www.optiquequeuleu.com/blog/${article.slug}`,
      author: {
        "@type": "Organization",
        name: "Optique Queuleu",
      },
    })),
  };

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogStructuredData) }}
      />

      <PageHero
        title="Actualités et conseils"
        intro="Les nouvelles du magasin, les marques qui arrivent et quelques conseils pour choisir vos lunettes."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Blog" }]}
      />

      <section aria-label="Articles du blog optique">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-8">
          <article className="border-b border-line pb-12 sm:pb-16">
            <Link href={`/blog/${latest.slug}`} className="group grid gap-6 lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-14">
              <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-muted">
                <Image
                  src={latest.image}
                  alt={latest.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div>
                <time className="text-sm text-muted-foreground" dateTime={latest.dateISO}>{latest.date}</time>
                <h2 className="heading-2 mt-2 underline-offset-[6px] group-hover:underline">{frTypo(latest.title)}</h2>
                <p className="mt-4 max-w-[54ch] leading-relaxed text-muted-foreground">{frTypo(latest.excerpt)}</p>
              </div>
            </Link>
          </article>

          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {older.map((article) => (
              <li key={article.slug}>
                <Link href={`/blog/${article.slug}`} className="group block">
                  <article>
                    <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-muted">
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <time className="mt-4 block text-sm text-muted-foreground" dateTime={article.dateISO}>{article.date}</time>
                    <h2 className="mt-1 text-lg font-semibold leading-snug text-ink underline-offset-4 group-hover:underline">
                      {frTypo(article.title)}
                    </h2>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{frTypo(article.excerpt)}</p>
                  </article>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-16 max-w-[62ch] leading-relaxed text-muted-foreground">
            À voir aussi&nbsp;: nos <Link href="/marques" className="link">marques de lunettes</Link>, nos{" "}
            <Link href="/verres" className="link">verres optiques</Link> et{" "}
            <Link href="/magasin" className="link">le magasin à Metz</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
