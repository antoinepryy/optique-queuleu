import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { frTypo } from "@/lib/typo";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";
import SectionTitle from "@/components/SectionTitle";
import { notFound } from "next/navigation";
import { articles } from "../articles-data";

// Generate all static paths at build time
export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// Dynamic metadata per article
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article introuvable",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      locale: "fr_FR",
      url: `https://www.optiquequeuleu.com/blog/${article.slug}`,
      siteName: "Optique Queuleu",
      publishedTime: article.dateISO,
      authors: ["Optique Queuleu"],
      images: [
        {
          url: `https://www.optiquequeuleu.com${article.image}`,
          width: 1200,
          height: 630,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [`https://www.optiquequeuleu.com${article.image}`],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  // Get recent articles (excluding the current one), max 3
  const recentArticles = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  // Schema.org BlogPosting structured data
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: `https://www.optiquequeuleu.com${article.image}`,
    datePublished: article.dateISO,
    dateModified: article.dateISO,
    url: `https://www.optiquequeuleu.com/blog/${article.slug}`,
    author: {
      "@type": "Organization",
      name: "Optique Queuleu",
      url: "https://www.optiquequeuleu.com",
    },
    publisher: {
      "@type": "LocalBusiness",
      name: "Optique Queuleu",
      logo: {
        "@type": "ImageObject",
        url: "https://www.optiquequeuleu.com/images/logo/favicon.png",
      },
      image: "https://www.optiquequeuleu.com/images/boutique/facade.webp",
      address: {
        "@type": "PostalAddress",
        streetAddress: "28 Rue de Queuleu",
        addressLocality: "Metz",
        postalCode: "57070",
        addressCountry: "FR",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.optiquequeuleu.com/blog/${article.slug}`,
    },
  };

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleStructuredData),
        }}
      />

      <PageHero
        title={frTypo(article.title)}
        intro={<time dateTime={article.dateISO}>{article.date}</time>}
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Blog", href: "/blog" }, { label: article.title }]}
        image={{ src: article.image, alt: article.imageAlt }}
      />

      <section>
        <div className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
          <article
            className="article-content text-[1.0625rem] leading-[1.75] text-foreground [&_a]:font-semibold [&_a]:text-primary-dark [&_a]:underline [&_a]:underline-offset-4 [&>h2]:mt-11 [&>h2]:mb-3 [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:leading-snug [&>h2]:tracking-tight [&>h2]:text-ink [&>p]:mt-4 [&_strong]:text-ink"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <SectionTitle>Articles récents</SectionTitle>
            <Link href="/blog" className="link">Tous les articles</Link>
          </div>
          <ul className="mt-9 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {recentArticles.map((recent) => (
              <li key={recent.slug}>
                <Link href={`/blog/${recent.slug}`} className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden rounded-sm bg-muted">
                    <Image
                      src={recent.image}
                      alt={recent.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <time className="mt-4 block text-sm text-muted-foreground" dateTime={recent.dateISO}>{recent.date}</time>
                  <h3 className="mt-1 text-lg font-semibold leading-snug text-ink underline-offset-4 group-hover:underline">
                    {frTypo(recent.title)}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RdvBand title="Un conseil, un essayage&nbsp;?">
        <p>
          Notre équipe d&apos;opticiens diplômés vous accueille du lundi au
          samedi. Vous pouvez aussi <Link href="/contact">nous écrire</Link>.
        </p>
      </RdvBand>
    </>
  );
}
