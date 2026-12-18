import Image from "next/image";
import Link from "next/link";
import type { Brand } from "./brands-data";

// Vignette d'une marque, partagée par /marques, /sport, /enfants-myopie et les
// fiches : la photo, puis le nom et le pays en dessous.
export default function UniversBrandCard({ brand }: { brand: Brand }) {
  return (
    <Link href={`/marques/${brand.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-muted">
        {brand.heroImage ? (
          <Image
            src={brand.heroImage}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover"
          />
        ) : brand.image ? (
          <div className="flex h-full items-center justify-center bg-white p-6 ring-1 ring-inset ring-line">
            <Image src={brand.image} alt="" width={280} height={140} className="max-h-20 w-auto max-w-[85%] object-contain" />
          </div>
        ) : null}
      </div>
      <h3 className="mt-3 font-semibold leading-snug text-ink underline-offset-4 group-hover:underline">{brand.name}</h3>
      <p className="text-sm text-muted-foreground">{brand.country}</p>
    </Link>
  );
}
