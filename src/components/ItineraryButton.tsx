import { GOOGLE_MAPS_DIRECTIONS_URL } from "@/lib/social";

// Bouton « Itinéraire » vers Google Maps. Vrai lien <a> : l'écouteur global
// OutboundClickTracker le reconnaît et envoie click_itinerary à GA4.
export default function ItineraryButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={GOOGLE_MAPS_DIRECTIONS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Itinéraire vers Optique Queuleu, 28 rue de Queuleu à Metz, sur Google Maps"
      className={`btn btn-outline ${className}`}
    >
      Itinéraire
    </a>
  );
}
