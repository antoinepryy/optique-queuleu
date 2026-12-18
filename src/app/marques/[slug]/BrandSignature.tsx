/** Points signature de la marque, en liste simple. */
export default function BrandSignature({
  brandName,
  items,
}: {
  brandName: string;
  items: string[];
}) {
  if (items.length === 0) return null;

  return (
    <div className="mt-14">
      <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        Ce qui distingue {brandName}
      </h2>
      <ul data-testid="brand-signature" className="mt-4 border-t border-line">
        {items.map((item) => (
          <li
            key={item}
            className="border-b border-line py-3 leading-relaxed text-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
