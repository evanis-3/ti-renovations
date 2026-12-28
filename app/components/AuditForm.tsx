"use client";

import { FormEvent, useState } from "react";

export default function AuditForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fields = [
      `Nom / Société : ${formData.get("name")}`,
      `Profil : ${formData.get("clientType")}`,
      `Téléphone : ${formData.get("phone")}`,
      `E-mail : ${formData.get("email")}`,
      `Prestation : ${formData.get("service") || "Non précisée"}`,
      "",
      `Message : ${formData.get("message") || "Aucun message"}`,
    ];
    const subject = encodeURIComponent("Demande de devis — TI Rénovations");
    const body = encodeURIComponent(fields.join("\n"));

    setSubmitted(true);
    window.location.href = `mailto:ti-renovations@bluewin.ch?subject=${subject}&body=${body}`;
  }

  if (submitted) {
    return (
      <div className="form-confirmation" role="status" aria-live="polite">
        <span className="confirmation-check">✓</span>
        <p className="eyebrow">Votre demande est prête</p>
        <h3>Merci pour votre confiance.</h3>
        <p>Votre application de messagerie s’ouvre avec les détails de votre demande. Envoyez le courriel pour nous la transmettre.</p>
        <a href="mailto:ti-renovations@bluewin.ch">Écrire directement à TI Rénovations ↗</a>
        <button type="button" className="form-reset" onClick={() => setSubmitted(false)}>Modifier ma demande</button>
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
      <button className="button button-red form-submit" type="submit">
        Envoyer ma demande de devis <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Vos informations sont utilisées uniquement pour répondre à votre demande.</p>
    </form>
  );
}
