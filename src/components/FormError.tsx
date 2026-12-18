"use client";

import { useEffect, useRef } from "react";

// Recentrée à l'affichage : l'en-tête et le bandeau fixes peuvent la masquer.
export default function FormError({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    ref.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <p
      ref={ref}
      className="rounded-sm bg-red-50 p-4 text-sm font-medium text-red-700"
      role="alert"
    >
      {children}
    </p>
  );
}
