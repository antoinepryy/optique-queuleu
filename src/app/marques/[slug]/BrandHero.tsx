import Image from "next/image";
import PageHero from "@/components/PageHero";
import type { Brand } from "../brands-data";

// La photo de campagne à droite quand elle existe. Sinon, brand.image peut être
// un logo : on le montre entier sur fond blanc, jamais recadré.
export default function BrandHero({ brand }: { brand: Brand }) {
  const crumbs = [
    { label: "Accueil", href: "/" },
    { label: "Marques", href: "/marques" },
    { label: brand.name },
  ];

  return (
    <>
      <PageHero
        title={brand.name}
        intro={brand.country}
        crumbs={crumbs}
        image={
          brand.heroImage
            ? {
                src: brand.heroImage,
                alt: `Lunettes ${brand.name} - ${brand.french ? "Créateur français" : brand.country}`,
              }
            : undefined
        }
      />
      {!brand.heroImage && brand.image && (
        <div className="border-b border-line">
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
            <Image
              src={brand.image}
              alt={brand.name}
              width={320}
              height={160}
              className="max-h-28 w-auto max-w-64 object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
