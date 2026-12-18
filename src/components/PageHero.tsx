import Image from "next/image";
import Link from "next/link";

type Crumb = { label: string; href?: string };

// En-tête des pages intérieures : le texte à gauche sur fond uni, la photo à
// droite, montrée telle quelle (ni voile sombre, ni texte posé dessus).
export default function PageHero({
  title,
  intro,
  crumbs,
  image,
  imageClassName = "",
  credit,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  image?: { src: string; alt: string };
  imageClassName?: string;
  credit?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-ink pt-[4.25rem] text-white">
      <div className={image ? "lg:grid lg:grid-cols-[1fr_minmax(0,44vw)]" : ""}>
        <div className={`px-6 py-10 sm:py-14 lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pr-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] ${image ? "lg:min-h-[27rem]" : ""}`}>
          <nav className="text-sm text-white/70" aria-label="Fil d'Ariane">
            <ol className="flex flex-wrap gap-x-2">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex min-w-0 max-w-full gap-x-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href ? (
                    <Link href={c.href} className="underline-offset-4 hover:text-white hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="line-clamp-1">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-5 max-w-[18ch] text-[2rem] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[2.75rem] lg:text-5xl">
            {title}
          </h1>
          {intro && <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-white/85 sm:text-lg">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <figure className="relative h-56 sm:h-80 lg:h-auto">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className={`object-cover ${imageClassName}`}
              priority
            />
            {credit && (
              <figcaption className="absolute right-0 bottom-0 bg-ink px-2 py-1 text-xs text-white/80">{credit}</figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}
