import Link from "next/link";
import type { BrandModel } from "../brands-details";

export default function BrandModels({ models }: { models: BrandModel[] }) {
  return (
    <section id="modeles" className="mt-12">
      <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        Les modèles emblématiques de la marque
      </h2>
      <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
        {models.map((model) => (
          <li key={model.name} className="grid gap-2 py-5 sm:grid-cols-3 sm:gap-6">
            <h3 className="font-semibold text-foreground">{model.name}</h3>
            <p className="leading-relaxed text-foreground/85 sm:col-span-2">
              {model.description}
            </p>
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
