import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RdvBand from "@/components/RdvBand";

export const metadata: Metadata = {
  title: "Verres Optiques Metz | ZEISS, Essilor, Seiko | Optique Queuleu",
  description:
    "Verres optiques haut de gamme à Metz : ZEISS, Essilor, Seiko, Novacel. Verres progressifs, unifocaux, anti-lumière bleue. Expertise et personnalisation chez Optique Queuleu.",
  keywords: [
    "verres optiques Metz",
    "ZEISS Metz",
    "Essilor Metz",
    "Seiko verres",
    "verres progressifs",
    "verres unifocaux",
    "anti-lumière bleue",
    "opticien Metz",
    "Novacel Mega Optic",
    "verres sur mesure"
  ],
  openGraph: {
    title: "Verres Optiques Haut de Gamme | Optique Queuleu Metz",
    description:
      "Découvrez nos verres ZEISS, Essilor, Seiko et Novacel. Solutions personnalisées pour votre vision à Metz.",
    url: "https://www.optiquequeuleu.com/verres",
    siteName: "Optique Queuleu",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/verriers/bandeau-marque.webp",
        width: 1200,
        height: 630,
        alt: "Verres optiques Optique Queuleu Metz"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Verres Optiques Metz | ZEISS, Essilor, Seiko",
    description:
      "Verres optiques haut de gamme : ZEISS, Essilor, Seiko, Novacel. Optique Queuleu à Metz.",
    images: ["/images/verriers/bandeau-marque.webp"]
  }
};

export default function VerresPage() {
  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Verres Optiques Optique Queuleu",
    "description": "Nos partenaires verriers de qualité supérieure",
    "itemListElement": [
      {
        "@type": "Product",
        "position": 1,
        "name": "Verres ZEISS",
        "description": "Verres optiques ZEISS de haute précision : innovation, qualité et personnalisation pour une vision exceptionnelle.",
        "brand": {
          "@type": "Brand",
          "name": "ZEISS"
        },
        "offers": {
          "@type": "Offer",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "LocalBusiness",
            "name": "Optique Queuleu",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Metz",
              "addressCountry": "FR"
            }
          }
        }
      },
      {
        "@type": "Product",
        "position": 3,
        "name": "Verres Essilor",
        "description": "Verres Essilor, leader mondial : innovation constante pour améliorer votre santé visuelle et votre qualité de vie.",
        "brand": {
          "@type": "Brand",
          "name": "Essilor"
        },
        "offers": {
          "@type": "Offer",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "LocalBusiness",
            "name": "Optique Queuleu",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Metz",
              "addressCountry": "FR"
            }
          }
        }
      },
      {
        "@type": "Product",
        "position": 2,
        "name": "Verres Seiko",
        "description": "Verres progressifs Seiko adaptés au mode de vie digital, fabrication française, certification Origine France Garantie.",
        "brand": {
          "@type": "Brand",
          "name": "Seiko"
        },
        "offers": {
          "@type": "Offer",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "LocalBusiness",
            "name": "Optique Queuleu",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Metz",
              "addressCountry": "FR"
            }
          }
        }
      },
      {
        "@type": "Product",
        "position": 4,
        "name": "Verres Novacel Mega Optic",
        "description": "Verres Novacel Mega Optic : qualité, engagement environnemental ISO 14001, matériau recyclable à l'infini.",
        "brand": {
          "@type": "Brand",
          "name": "Novacel Mega Optic"
        },
        "offers": {
          "@type": "Offer",
          "availability": "https://schema.org/InStock",
          "seller": {
            "@type": "LocalBusiness",
            "name": "Optique Queuleu",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Metz",
              "addressCountry": "FR"
            }
          }
        }
      }
    ]
  };

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageHero
        title="Nos verres optiques à Metz"
        intro="Quatre verriers, pour choisir selon votre vue, vos habitudes et vos besoins&nbsp;: ZEISS, Seiko, Essilor et Novacel Mega Optic."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Verres" }]}
        image={{ src: "/images/boutique/interieur-4.webp", alt: "Verres optiques et lentilles de précision" }}
      />

      <section aria-labelledby="zeiss-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:py-20 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div>
            <div className="flex h-24 items-center">
              <Image src="/images/verriers/zeiss.webp" alt="Œil derrière un verre ZEISS" width={240} height={120} className="max-h-24 w-auto max-w-48 object-contain object-left" />
            </div>
            <h2 id="zeiss-heading" className="heading-2 mt-6">Verres ZEISS</h2>
          </div>
          <div className="max-w-[66ch] space-y-4 leading-relaxed text-muted-foreground [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink">
            <p>
              ZEISS développe des verres progressifs, unifocaux et spécialisés depuis plus de 170 ans. <Link href="/magasin" className="link">Optique Queuleu</Link> est partenaire de la marque.
            </p>
            <h3>Précision optique</h3>
            <p>
              Les verres ZEISS offrent une grande clarté et une vision nette dans toutes les situations.
            </p>
            <h3>Verres sur mesure</h3>
            <p>
              ZEISS propose des verres adaptés à votre style de vie&nbsp;: conduite, travail sur ordinateur ou activités en extérieur. Nous les montons sur <Link href="/marques" className="link">la monture de votre choix</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="seiko-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:py-20 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div>
            <div className="flex h-24 items-center">
              <Image src="/images/marques/seiko.webp" alt="Seiko" width={240} height={120} className="max-h-24 w-auto max-w-48 object-contain object-left" />
            </div>
            <h2 id="seiko-heading" className="heading-2 mt-6">Verres Seiko</h2>
          </div>
          <div className="max-w-[66ch] space-y-4 leading-relaxed text-muted-foreground [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink">
            <p>
              Nos yeux sont de plus en plus exposés aux écrans et à la lumière bleue. Seiko a repensé ses verres progressifs pour ces usages, et les propose en fabrication française, avec la certification Origine France Garantie.
            </p>
            <h3>Garantie 3 ans</h3>
            <p>
              Seiko offre 3 ans de garantie sur tous les types de verre*.
            </p>
            <p className="text-sm">*sous réserve de posséder la carte d&apos;authenticité.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="essilor-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:py-20 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <div>
            <div className="flex h-24 items-center">
              <Image src="/images/verriers/essilor-logo.webp" alt="Essilor" width={240} height={120} className="max-h-24 w-auto max-w-48 object-contain object-left" />
            </div>
            <h2 id="essilor-heading" className="heading-2 mt-6">Verres Essilor</h2>
          </div>
          <div className="max-w-[66ch] space-y-4 leading-relaxed text-muted-foreground [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink">
            <p>
              Essilor est le leader mondial des verres de lunettes et des verres progressifs. Sa mission&nbsp;: améliorer la vue pour améliorer la vie.
            </p>
            <p>
              Son département recherche et développement fait évoluer en continu la correction visuelle et la protection de la vue.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="novacel-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:py-20 lg:grid-cols-[4fr_8fr] lg:gap-16 lg:px-8">
          <h2 id="novacel-heading" className="heading-2">Verres Novacel Mega Optic</h2>
          <div className="max-w-[66ch] space-y-4 leading-relaxed text-muted-foreground [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink">
            <p>
              Mega Optic est une entreprise à taille humaine, simple et
              disponible. Elle est certifiée ISO 14001, la norme de management
              environnemental, et propose plus de 17 verres différents.
            </p>
            <h3>Un matériau recyclable à l&apos;infini</h3>
            <p>
              Mega Optic est le premier verrier à proposer un matériau
              recyclable à l&apos;infini.
            </p>
          </div>
        </div>
      </section>

      <RdvBand title="Trouvons les verres qu'il vous faut">
        <p>
          Venez avec votre ordonnance, ou commencez par un{" "}
          <Link href="/bilan-vision-zeiss">Bilan Vision</Link>. Nous avons aussi{" "}
          <Link href="/marques">plus de 50 marques de montures</Link> et des{" "}
          <Link href="/lentilles">lentilles de contact</Link>.
        </p>
      </RdvBand>
    </>
  );
}
