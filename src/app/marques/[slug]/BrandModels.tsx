import Image from "next/image";
import Link from "next/link";
import type { BrandModel } from "../brands-details";

export default function BrandModels({ models }: { models: BrandModel[] }) {
  return (
    <section id="modeles" className="mt-12">
      <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        Les modèles emblématiques de la marque
      </h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {models.map(({ name, description, image }) => (
          <li key={name} className="overflow-hidden rounded-sm border border-gray-200 bg-white">
            {image && (
              <div className="relative aspect-2/1">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 816px) 244px, (min-width: 768px) calc((100vw - 80px) / 3), (min-width: 640px) calc(100vw - 48px), calc(100vw - 40px)"
                  className="object-contain"
                />
              </div>
            )}
            <div className="p-4">
              <h3 className="font-semibold text-foreground">{name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
        À essayer en magasin selon disponibilité.{" "}
        <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">
          Contactez-nous avant de vous déplacer.
        </Link>
      </p>
    </section>
  );
}
