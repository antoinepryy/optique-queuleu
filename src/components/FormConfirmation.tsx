"use client";

import { useEffect, useRef } from "react";

// Le formulaire disparaît à l'envoi et la page se raccourcit : sans recentrage,
// la confirmation peut se retrouver hors de l'écran. Le focus la fait aussi
// annoncer par les lecteurs d'écran.
export default function FormConfirmation({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div ref={ref} tabIndex={-1} className="py-8 outline-none">
      <h3 className="mb-4 text-2xl font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground">{children}</p>
      <p className="mt-4 text-sm text-muted-foreground">
        Besoin urgent&nbsp;?{" "}
        <a
          href="tel:+33387373036"
          className="font-semibold text-primary hover:underline"
        >
          03 87 37 30 36
        </a>
      </p>
    </div>
  );
}
