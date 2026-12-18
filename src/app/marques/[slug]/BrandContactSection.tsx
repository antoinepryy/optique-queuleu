import ContactForm from "@/components/ContactForm";

export default function BrandContactSection({ brandName }: { brandName: string }) {
  return (
    <section
      data-testid="brand-contact"
      className="border-t border-line bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="heading-2">
              Une question sur {brandName}{"\u00a0?"}
            </h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-muted-foreground">
              Dites-nous ce que vous cherchez&nbsp;: nous vérifions la disponibilité du
              modèle et préparons votre essayage au 28 rue de Queuleu à Metz.
            </p>
            <div className="mt-8 space-y-4">
              <a
                href="https://www.doctolib.fr/opticien/metz/optique-queuleu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Prendre rendez-vous
              </a>
              <p className="text-sm text-muted-foreground">
                Ou par téléphone au{" "}
                <a
                  href="tel:+33387373036"
                  className="link"
                >
                  03 87 37 30 36
                </a>
              </p>
            </div>
          </div>
          <div className="lg:border-l lg:border-line lg:pl-16">
            <ContactForm brand={brandName} />
          </div>
        </div>
      </div>
    </section>
  );
}
