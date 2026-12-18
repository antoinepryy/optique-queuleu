"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="heading-2">
        Une erreur est survenue
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Nous sommes désolés, quelque chose s&apos;est mal passé. Veuillez
        réessayer.
      </p>
      <button
        onClick={() => reset()}
        className="btn btn-primary mt-8"
      >
        Réessayer
      </button>
    </main>
  );
}
