"use client";

import { useState } from "react";
import TiLogo from "./TiLogo";

const links = [
  ["Accueil", "#accueil"],
  ["Le constat", "#constat"],
  ["Nos prestations", "#prestations"],
  ["Peinture intumescente", "#peinture"],
  ["Notre méthode", "#methode"],
  ["Conformité", "#conformite"],
  ["Contact", "#contact"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#accueil" aria-label="TI Rénovations, accueil">
          <TiLogo />
        </a>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>
        <nav
          id="primary-navigation"
          className={`primary-navigation${menuOpen ? " navigation-open" : ""}`}
          aria-label="Navigation principale"
        >
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Demander un devis <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
