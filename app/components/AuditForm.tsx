"use client";

import { FormEvent, useRef, useState } from "react";

export default function AuditForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const sending = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      return;
    }

    const formData = new FormData(event.currentTarget);
    formData.set("access_key", accessKey);
    formData.set("subject", "Demande de devis — TI Rénovations");

    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      setStatus(response.ok && result.success === true ? "success" : "error");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="form-confirmation" role="status" aria-live="polite">
        <span className="confirmation-check">✓</span>
        <p className="eyebrow">Demande envoyée</p>
        <h3>Merci pour votre contiance, votre demande a bien été envoyée</h3>
        <button type="button" className="form-reset" onClick={() => setStatus("idle")}>Envoyer une autre demande</button>
      </div>
    );
  }

  return (
    <form className="audit-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <p className="eyebrow">Votre chantier</p>
        <p>Décrivez les travaux à réaliser pour recevoir un devis.</p>
      </div>
      <label>
        Nom / Société <span>*</span>
        <input name="name" type="text" autoComplete="name" placeholder="Votre nom ou votre société" required />
      </label>
      <label>
        Type de client <span>*</span>
        <select name="clientType" defaultValue="" required>
          <option value="" disabled>Sélectionner votre profil</option>
          <option>Régie</option>
          <option>Propriétaire</option>
          <option>Architecte</option>
          <option>Entreprise générale</option>
        </select>
      </label>
      <div className="form-row">
        <label>
          Téléphone <span>*</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+41 ..." required />
        </label>
        <label>
          E-mail <span>*</span>
          <input name="email" type="email" autoComplete="email" placeholder="vous@exemple.ch" required />
        </label>
      </div>
      <label>
        Type de prestation
        <select name="service" defaultValue="">
          <option value="">Choisir une prestation</option>
          <option>Obturations coupe-feu</option>
          <option>Plaques coupe-feu</option>
          <option>Mise en conformité coupe-feu</option>
          <option>Conseils, études & mise en conformité</option>
          <option>Peinture intumescente</option>
          <option>Remplissage & rembourrage de gaines</option>
          <option>Revêtements coupe-feu & acoustiques</option>
          <option>Joints coupe-feu</option>
          <option>Isolation technique</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={4} placeholder="Décrivez le chantier et les travaux souhaités..." />
      </label>
      <button className="button button-red form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande de devis"} <span aria-hidden="true">↗</span>
      </button>
      {status === "sending" && <p className="form-note" role="status">Envoi de votre demande en cours…</p>}
      {status === "error" && <p className="form-error" role="alert">L’envoi a échoué. Veuillez réessayer ou nous contacter directement.</p>}
      <p className="form-note">Vos informations sont utilisées uniquement pour répondre à votre demande.</p>
    </form>
  );
}
