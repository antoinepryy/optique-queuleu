"use client";

import { useState } from "react";
import emailjs from "emailjs-com";
import FormConfirmation from "@/components/FormConfirmation";
import FormError from "@/components/FormError";
import { trackConversion } from "@/lib/gtag";
import { trackMetaEvent } from "@/lib/meta";

export default function ContactForm({ brand }: { brand?: string }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const defaultMessage = brand
    ? `Bonjour, je suis intéressé(e) par les lunettes ${brand}.`
    : "";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: defaultMessage,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: brand
            ? `[Marque : ${brand}]\n\n${formData.message}`
            : formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      .then(() => {
        trackConversion("form");
        trackMetaEvent("form");
        setIsSubmitted(true);
        setFormData({ name: "", phone: "", email: "", message: defaultMessage });
      })
      .catch(() => {
        setError(
          "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter par téléphone."
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  if (isSubmitted) {
    return (
      <FormConfirmation title={"Message envoyé\u00a0!"}>
        Merci pour votre message. Nous vous recontacterons dans les plus brefs
        délais.
      </FormConfirmation>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-foreground"
          >
            Nom *
          </label>
          <input
            type="text"
            id="contact-name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="mt-1 block w-full rounded-sm border border-[#8496a4] bg-white px-3 py-2.5 text-base sm:px-4 sm:py-3 text-foreground focus:border-primary"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-foreground"
          >
            Téléphone *
          </label>
          <input
            type="tel"
            id="contact-phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 block w-full rounded-sm border border-[#8496a4] bg-white px-3 py-2.5 text-base sm:px-4 sm:py-3 text-foreground focus:border-primary"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-foreground"
        >
          Email *
        </label>
        <input
          type="email"
          id="contact-email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="mt-1 block w-full rounded-sm border border-[#8496a4] bg-white px-3 py-2.5 text-base sm:px-4 sm:py-3 text-foreground focus:border-primary"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-foreground"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          required
          value={formData.message}
          onChange={handleChange}
          className="mt-1 block w-full rounded-sm border border-[#8496a4] bg-white px-3 py-2.5 text-base sm:px-4 sm:py-3 text-foreground focus:border-primary"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="rgpd"
          name="rgpd"
          required
          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
        />
        <label
          htmlFor="rgpd"
          className="text-xs leading-relaxed text-muted-foreground"
        >
          En soumettant ce formulaire, j&apos;accepte que les informations
          saisies soient exploitées dans le cadre de la demande de contact et de
          la relation commerciale qui peut en découler, conformément au RGPD.
        </label>
      </div>

      {error && <FormError>{error}</FormError>}

      <button
        type="submit"
        disabled={isLoading}
        className="btn btn-primary"
      >
        {isLoading ? "Envoi en cours..." : "Envoyer"}
      </button>
    </form>
  );
}
