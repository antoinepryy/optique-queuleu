import type { BrandSpecs } from "../brands-details";

const LABELS: Array<{ key: keyof BrandSpecs; label: string }> = [
  { key: "founded", label: "Création" },
  { key: "origin", label: "Origine de la marque" },
  { key: "group", label: "Groupe" },
  { key: "madeIn", label: "Fabrication" },
  { key: "materials", label: "Matériaux" },
  { key: "frameTypes", label: "Types de montures" },
  { key: "audience", label: "Collections" },
  { key: "warranty", label: "Garantie" },
];

function formatValue(value: string | string[]): string {
  return Array.isArray(value) ? value.join(", ") : value;
}

export default function BrandSpecsTable({ specs }: { specs: BrandSpecs }) {
  const rows = LABELS.map(({ key, label }) => ({ label, value: specs[key] })).filter(
    (row): row is { label: string; value: string | string[] } =>
      Array.isArray(row.value) ? row.value.length > 0 : Boolean(row.value)
  );

  if (rows.length === 0) return null;

  return (
    <div data-testid="brand-specs" className="mt-12">
      <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        La marque en bref
      </h2>
      <dl className="mt-4 border-t border-line">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-x-6 border-b border-line py-3 sm:grid-cols-[13rem_1fr]"
          >
            <dt className="text-muted-foreground">
              {row.label}
            </dt>
            <dd className="font-medium text-ink">
              {formatValue(row.value)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
