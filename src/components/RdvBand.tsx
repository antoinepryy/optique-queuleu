import { DOCTOLIB_URL } from "@/components/BookingCta";

// Bloc de fin de page : une phrase, le rendez-vous, le téléphone.
export default function RdvBand({
  title = "Prendre rendez-vous",
  children,
  label = "Prendre rendez-vous",
}: {
  title?: string;
  children?: React.ReactNode;
  label?: string;
}) {
  return (
    <section className="bg-ink text-white" aria-labelledby="rdv-heading">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <h2 id="rdv-heading" className="heading-2 text-white">{title}</h2>
          {children && <div className="mt-4 max-w-[62ch] leading-relaxed text-white/85 [&_a]:underline [&_a]:underline-offset-4">{children}</div>}
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={DOCTOLIB_URL} target="_blank" rel="noopener noreferrer" className="btn btn-light">
            {label}
          </a>
          <a href="tel:+33387373036" className="btn btn-ghost" aria-label="Appeler Optique Queuleu au 03 87 37 30 36">
            03 87 37 30 36
          </a>
        </div>
      </div>
    </section>
  );
}
