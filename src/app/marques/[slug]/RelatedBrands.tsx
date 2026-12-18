import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import type { Brand } from "../brands-data";
import UniversBrandCard from "../UniversBrandCard";

export default function RelatedBrands({ brands }: { brands: Brand[] }) {
  if (brands.length === 0) return null;

  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <SectionTitle>Marques similaires</SectionTitle>
          <Link href="/marques" className="link">
            Toutes les marques
          </Link>
        </div>
        <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((b) => (
            <li key={b.slug}>
              <UniversBrandCard brand={b} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
