import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import LentillesForm from "@/components/LentillesForm";

export const metadata: Metadata = {
  title: "Lentilles de Contact à Metz | Adaptation & Suivi Personnalisé | Optique Queuleu",
  description:
    "Opticien spécialisé en lentilles de contact à Metz. Adaptation personnalisée de lentilles journalières, mensuelles et rigides. Marques Alcon, CooperVision, Bausch & Lomb. Pré-commande et suivi expert.",
  openGraph: {
    title: "Lentilles de Contact à Metz | Optique Queuleu",
    description:
      "Adaptation personnalisée de lentilles de contact à Metz. Lentilles journalières, mensuelles et rigides. Marques premium et suivi expert.",
    url: "https://www.optiquequeuleu.com/lentilles",
    siteName: "Optique Queuleu",
    images: [
      {
        url: "/images/produits/lentilles.webp",
        width: 1200,
        height: 630,
        alt: "Lentilles de contact chez Optique Queuleu à Metz",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lentilles de Contact à Metz | Optique Queuleu",
    description:
      "Adaptation personnalisée de lentilles de contact à Metz. Lentilles journalières, mensuelles et rigides. Marques premium et suivi expert.",
    images: ["/images/produits/lentilles.webp"],
  },
};

const fabricants = [
  "Alcon",
  "Bausch & Lomb",
  "CooperVision",
  "Johnson & Johnson",
  "Menicon",
  "Ophtalmic",
];

export default function LentillesPage() {
  return (
    <>
      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Adaptation de lentilles de contact",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Optique Queuleu",
              "image": "https://www.optiquequeuleu.com/images/produits/lentilles.webp",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "28 Rue de Queuleu",
                "addressLocality": "Metz",
                "postalCode": "57070",
                "addressCountry": "FR"
              },
              "telephone": "+33387373036",
              "url": "https://www.optiquequeuleu.com"
            },
            "areaServed": {
              "@type": "City",
              "name": "Metz"
            },
            "description": "Service d'adaptation personnalisée de lentilles de contact à Metz. Lentilles journalières, mensuelles et rigides de marques premium : Alcon, Bausch & Lomb, CooperVision, Johnson & Johnson.",
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock"
            }
          }),
        }}
      />

      <PageHero
        title="Lentilles de contact à Metz"
        intro="Renseignez votre correction en ligne, nous préparons votre commande et vous la retirez au magasin."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Lentilles" }]}
        image={{
          src: "/images/produits/lentilles.webp",
          alt: "Lentille de contact souple posée sur un doigt",
        }}
      >
        <a href="#precommande" className="btn btn-primary">Pré-commander</a>
      </PageHero>

      {/* Formulaire pré-commande */}
      <section id="precommande" className="scroll-mt-20" aria-labelledby="precommande-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-24 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
          <div>
            <SectionTitle id="precommande-heading">Pré-commander vos lentilles</SectionTitle>
            <p className="mt-5 max-w-[50ch] leading-relaxed text-muted-foreground sm:text-lg">
              Pour un renouvellement, il nous faut vos coordonnées et les
              informations de votre ordonnance. Le retrait se fait{" "}
              <Link href="/magasin" className="link">au magasin</Link>.
            </p>
            <h3 className="mt-10 text-lg font-semibold text-ink">Les fabricants</h3>
            <ul className="mt-3 max-w-sm border-t border-line" aria-label="Liste des fabricants de lentilles">
              {fabricants.map((fab) => (
                <li key={fab} className="border-b border-line py-2.5">{fab}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">Lentilles journalières, mensuelles et rigides.</p>
          </div>
          <div className="lg:border-l lg:border-line lg:pl-16">
            <LentillesForm />
          </div>
        </div>
      </section>

      {/* Adaptation */}
      <section className="bg-muted" aria-labelledby="contact-lentilles">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 sm:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
          <SectionTitle id="contact-lentilles">Première fois en lentilles&nbsp;?</SectionTitle>
          <div className="max-w-[62ch]">
            <p className="leading-relaxed text-muted-foreground sm:text-lg">
              Nos opticiens diplômés vous accompagnent dans le choix et
              l&apos;adaptation&nbsp;: lentilles journalières, mensuelles, toriques ou
              rigides, selon votre correction et votre mode de vie. Vous pouvez
              aussi comparer avec{" "}
              <Link href="/verres" className="link">des verres correcteurs</Link>.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:+33387373036" className="btn btn-primary" aria-label="Appeler Optique Queuleu au 03 87 37 30 36">
                03 87 37 30 36
              </a>
              <Link href="/contact" className="btn btn-outline">Nous contacter</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
