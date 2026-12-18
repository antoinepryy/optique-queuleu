import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { articles } from "@/app/blog/articles-data";

export const metadata: Metadata = {
  title: "Plan du site",
  description:
    "Plan du site Optique Queuleu : retrouvez l'ensemble des pages de votre opticien à Metz.",
  robots: {
    index: false,
    follow: true,
  },
};

const sections = [
  {
    title: "Pages principales",
    links: [
      { href: "/", label: "Accueil" },
      { href: "/marques", label: "Nos marques" },
      { href: "/sport", label: "Sport & performance" },
      { href: "/enfants-myopie", label: "Vision de l'enfant & myopie" },
      { href: "/verres", label: "Nos verres" },
      { href: "/magasin", label: "Le magasin" },
      { href: "/notre-approche", label: "Notre approche" },
      { href: "/lentilles", label: "Lentilles de contact" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Nos services",
    links: [
      { href: "/bilan-vision-zeiss", label: "Bilan Vision ZEISS" },
      { href: "/prescription-48h", label: "Prescription en 48h" },
      { href: "/vision-minute", label: "Vision Minute · OOMADE (impression 3D)" },
    ],
  },
];

export default function PlanDuSitePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Plan du site - Optique Queuleu",
    description:
      "Plan du site Optique Queuleu, opticien à Metz.",
    url: "https://www.optiquequeuleu.com/plan-du-site",
    publisher: {
      "@type": "Organization",
      name: "Optique Queuleu 2.0",
      url: "https://www.optiquequeuleu.com",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero title="Plan du site" crumbs={[{ label: "Accueil", href: "/" }, { label: "Plan du site" }]} />

      {/* Content */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-3 text-lg font-semibold text-ink">
                {section.title}
              </h2>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-foreground transition-colors underline-offset-4 hover:text-primary-dark hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Blog */}
          <div>
            <h2 className="mb-3 text-lg font-semibold text-ink">
              Blog
            </h2>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/blog"
                  className="font-medium text-foreground transition-colors underline-offset-4 hover:text-primary-dark hover:underline"
                >
                  Tous les articles
                </Link>
              </li>
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="text-foreground transition-colors underline-offset-4 hover:text-primary-dark hover:underline"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informations légales */}
          <div>
            <h2 className="mb-3 text-lg font-semibold text-ink">
              Informations
            </h2>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-foreground transition-colors underline-offset-4 hover:text-primary-dark hover:underline"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
