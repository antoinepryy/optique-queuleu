import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-40 pb-24 lg:px-8">
      <h1 className="heading-2">Cette page n&apos;existe pas, ou plus</h1>
      <p className="mt-4 max-w-[52ch] leading-relaxed text-muted-foreground sm:text-lg">
        Le lien est peut-être ancien. Vous cherchiez sans doute{" "}
        <Link href="/marques" className="link">une marque</Link>,{" "}
        <Link href="/magasin" className="link">le magasin</Link> ou{" "}
        <Link href="/contact" className="link">comment nous joindre</Link>.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
