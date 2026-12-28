import AuditForm from "./components/AuditForm";
import CurrentYear from "./components/CurrentYear";
import ProjectGallery from "./components/ProjectGallery";
import SiteHeader from "./components/SiteHeader";
import TiLogo from "./components/TiLogo";
import type { ReactNode } from "react";

type ServiceIconName =
  | "obturations"
  | "plaques"
  | "portes"
  | "peinture"
  | "conformite"
  | "gaines"
  | "revetements"
  | "joints"
  | "isolation";

type Service = {
  number: string;
  title: string;
  text: string;
  icon: ServiceIconName;
  rating: string;
};

const services: Service[] = [
  {
    number: "01",
    title: "Obturations coupe-feu",
    text: "Manchettes métalliques, mortier et calfeutrement des traversées de tuyaux et de câbles.",
    icon: "obturations",
    rating: "EI 30 – EI 120 · AEAI",
  },
  {
    number: "02",
    title: "Plaques coupe-feu",
    text: "Pose et découpe sur mesure de panneaux coupe-feu rigides enduits et homologués AEAI.",
    icon: "plaques",
    rating: "EI 30 – EI 120 · AEAI",
  },
  {
    number: "03",
    title: "Mise en conformité coupe-feu",
    text: "Contrôle, reprise des traversées et joints non conformes, et mise aux normes AEAI / ECA Vaud avec dossier de traçabilité.",
    icon: "obturations",
    rating: "EI 30 – EI 120 · AEAI",
  },
  {
    number: "04",
    title: "Peinture intumescente",
    text: "Protection invisible des structures en acier et en bois, appliquée au rouleau ou par projection Airless.",
    icon: "peinture",
    rating: "R 30 · R 60 · R 90",
  },
  {
    number: "05",
    title: "Conseils, études & mise en conformité",
    text: "Visite sur site dans le canton de Vaud, choix des solutions homologuées AEAI et remise aux normes ECA Vaud.",
    icon: "conformite",
    rating: "EI 30 – EI 120 · AEAI",
  },
  {
    number: "06",
    title: "Remplissage & rembourrage de gaines",
    text: "Calfeutrement haute densité des gaines techniques et de ventilation, ainsi que des passages CVSE.",
    icon: "gaines",
    rating: "EI 30 – EI 120 · AEAI",
  },
  {
    number: "07",
    title: "Revêtements coupe-feu & acoustiques",
    text: "Encoffrement, habillage coupe-feu et correction acoustique de structures, parois et conduits techniques.",
    icon: "revetements",
    rating: "EI 30 – EI 120 · AEAI",
  },
  {
    number: "08",
    title: "Joints coupe-feu",
    text: "Réalisation de joints souples de dilatation et de raccordement avec mastics, résines et cordons homologués AEAI.",
    icon: "joints",
    rating: "EI 30 – EI 120 · AEAI",
  },
  {
    number: "09",
    title: "Isolation technique",
    text: "Isolation thermique, acoustique et coupe-feu des conduites CVSE, tuyauteries et installations techniques.",
    icon: "isolation",
    rating: "EI 30 – EI 120 · AEAI",
  },
];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  let shape: ReactNode;

  switch (name) {
    case "obturations":
      shape = <><path d="M5 18h13v12H5M30 18h13v12H30" /><path d="M5 24h38M18 18v12m12-12v12" /><circle cx="24" cy="24" r="3" /></>;
      break;
    case "plaques":
      shape = <><rect x="11" y="6" width="26" height="36" rx="1" /><path d="M17 14h14M17 20h14M17 26h14M17 32h14" /><circle cx="15" cy="10" r="1" /><circle cx="33" cy="38" r="1" /></>;
      break;
    case "portes":
      shape = <><path d="M11 42V7h26v35M17 42V12h14v30M8 42h32" /><circle cx="27" cy="27" r="1.5" /></>;
      break;
    case "peinture":
      shape = <><path d="M8 12h20a4 4 0 0 1 4 4v4H8zM32 17h7v10h-7M35.5 27v12M29 39h13" /><path d="M14 12V8h16" /></>;
      break;
    case "conformite":
      shape = <><path d="M13 7h22v35H13zM18 14h12M18 21h12M18 28h6" /><path d="m27 33 4 4 8-9" /></>;
      break;
    case "gaines":
      shape = <><path d="M6 13h36v22H6zM12 13v22m6-22v22m6-22v22m6-22v22m6-22v22" /><path d="M6 24h36M10 40h28" /></>;
      break;
    case "revetements":
      shape = <><rect x="8" y="8" width="32" height="32" rx="1" /><rect x="16" y="16" width="16" height="16" rx="1" /><path d="M8 24h8m16 0h8M24 8v8m0 16v8" /></>;
      break;
    case "joints":
      shape = <><path d="M7 9h12v30H7M29 9h12v30H29" /><path d="M19 13c-4 3 4 5 0 8s4 5 0 8 4 5 0 8m10-24c4 3-4 5 0 8s-4 5 0 8-4 5 0 8" /></>;
      break;
    case "isolation":
      shape = <><path d="M5 18h38v12H5zM5 24h38" /><path d="M12 18v12m6-12v12m12-12v12m6-12v12M14 11h20m-17 0 3 7m14-7-3 7" /></>;
      break;
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shape}
    </svg>
  );
}

const reasons = [
  "Spécialisation en compartimentage coupe-feu",
  "Un spécialiste expérimenté en pose coupe-feu",
  "Jusqu’à 8 ouvriers qualifiés mobilisables pour tenir les délais et intervenir avec réactivité",
  "Un interlocuteur dédié, sans sous-traitance",
  "Dossier de traçabilité complet et structuré",
  "Coordination CVSE fluide avec vos équipes",
];

const references = [
  {
    number: "01",
    title: "Data Center — Nestlé",
    location: "Bussigny · Vaud",
    description:
      "Compartimentage coupe-feu haute exigence, calfeutrement de passages de câbles et mise en conformité EI 90 / EI 120 en environnement critique.",
  },
  {
    number: "02",
    title: "B. Braun Medical",
    location: "Crissier · Canton de Vaud",
    description:
      "Protection incendie passive, calfeutrements coupe-feu et mise en conformité AEAI sur site industriel pharmaceutique et médical.",
  },
  {
    number: "03",
    title: "Implenia Suisse SA",
    location: "Canton de Vaud",
    description:
      "Partenaire spécialisé en compartimentage coupe-feu, peinture intumescente et calfeutrements techniques sur grands chantiers.",
  },
  {
    number: "04",
    title: "Nombreuses régies et gérances immobilières du Canton de Vaud",
    location: "Canton de Vaud",
    description:
      "Partenaire privilégié de plusieurs gérances vaudoises pour l’entretien coupe-feu, les reprises après contrôle ECA Vaud et les remises en état entre locataires.",
  },
];

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  light = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? " section-heading-light" : ""}`}>
      <div className="section-index">{index}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="accueil">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-content container">
            <p className="hero-kicker">
              <span className="live-dot" />
              PROTECTION INCENDIE <span className="hero-divider">—</span> FIRE
              SAFE <span className="hero-location">| Canton de Vaud & Suisse romande</span>
            </p>
            <h1>
              Sécuriser vos
              <br />
              bâtiments, <em>c&apos;est</em>
              <br />
              notre métier.
            </h1>
            <p className="hero-subtitle">
              Coupe-feu <span>•</span> Résine <span>•</span> Mortier{" "}
              <span>•</span> Manchettes <span>•</span> Peinture intumescente
            </p>
            <div className="hero-actions">
              <a className="button button-red" href="#contact">
                Demander un devis <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-outline" href="#prestations">
                Découvrir nos 9 domaines <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-bottom">
              <a href="https://maps.google.com/?q=Route+de+Rolle+13,+1162+Saint-Prex">
                Route de Rolle 13, 1162 Saint-Prex
              </a>
              <a href="mailto:ti-renovations@bluewin.ch">
                ti-renovations@bluewin.ch
              </a>
              <a href="tel:+41797749172">+41 79 774 91 72</a>
              <span className="hero-coordinates">Interventions partout dans le canton de Vaud</span>
            </div>
          </div>
          <div className="hero-caption">
            <span>La sécurité se pense dans le détail.</span>
            <span>01 / 11</span>
          </div>
        </section>

        <section className="credibility-strip" aria-label="Chiffres clés">
          <div className="container credibility-grid">
            <article className="credibility-item">
              <strong>100%</strong>
              <span>Produits homologués AEAI</span>
            </article>
            <article className="credibility-item">
              <strong>EI 30 – EI 120</strong>
              <span>Résistance au feu certifiée*</span>
            </article>
            <article className="credibility-item">
              <strong>Jusqu’à 8</strong>
              <span>Ouvriers qualifiés sur chantier</span>
            </article>
            <article className="credibility-item">
              <strong>Canton de Vaud</strong>
              <span>Intervention rapide & réactive</span>
            </article>
          </div>
          <p className="credibility-note">*Selon le système homologué, le support et la configuration de l’ouvrage.</p>
        </section>

        <section className="section section-pale" id="constat">
          <div className="container">
            <SectionHeading
              index="01"
              eyebrow="Le constat"
              title="Votre bâtiment, votre responsabilité."
              description="En Suisse, la responsabilité de la protection incendie incombe aux propriétaires et exploitants. La conformité des ouvrages doit être pensée, réalisée et documentée."
            />
            <div className="framework-grid">
              <article className="framework-card">
                <span className="framework-mark">PPI</span>
                <p className="card-overline">01 / Référentiel national</p>
                <h3>PPI 2015</h3>
                <p>Prescriptions de protection incendie AEAI, état au 1.4.2026.</p>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </article>
              <article className="framework-card">
                <span className="framework-mark">VD</span>
                <p className="card-overline">02 / Autorité cantonale</p>
                <h3>ECA Vaud</h3>
                <p>Contrôles, agréments et concept de protection incendie.</p>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </article>
              <article className="framework-card">
                <span className="framework-mark">AQ</span>
                <p className="card-overline">03 / Assurance qualité</p>
                <h3>DAQ 1 à 4</h3>
                <p>Degré d’assurance qualité selon DPI AEAI 11-15.</p>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </article>
            </div>
            <blockquote className="statement">
              <span>“</span>
              Un spécialiste dédié réalise et documente vos travaux de protection incendie dans le canton de Vaud.
            </blockquote>
          </div>
        </section>

        <section className="section" id="equipe">
          <div className="container about-grid">
            <div>
              <SectionHeading
                index="02"
                eyebrow="Qui sommes-nous"
                title="Un spécialiste présent sur chaque chantier."
                description="Basé à Saint-Prex, TI Rénovations s’appuie sur une équipe expérimentée pouvant mobiliser jusqu’à 8 ouvriers qualifiés sur le terrain. Cette capacité permet d’assurer aussi bien les interventions rapides en régie que les chantiers de grande envergure dans tout le canton de Vaud. Le spécialiste reste votre interlocuteur dédié du devis à la réalisation soignée, sans sous-traitance. Travaux de compartimentage coupe-feu et de protection incendie en neuf, en rénovation et en mise en conformité pour les régies, les entreprises générales, les architectes et les propriétaires partout dans le canton de Vaud."
              />
              <a className="text-link" href="#contact">
                Demander un devis <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="strength-list">
              <article className="strength">
                <span className="strength-number">01</span>
                <div><h3>Jusqu’à 8 ouvriers qualifiés</h3><p>Une capacité de mobilisation adaptée aux interventions rapides comme aux grands chantiers.</p></div>
              </article>
              <article className="strength">
                <span className="strength-number">02</span>
                <div><h3>Un interlocuteur dédié</h3><p>Un contact direct du devis jusqu’à la réalisation soignée des travaux.</p></div>
              </article>
              <article className="strength">
                <span className="strength-number">03</span>
                <div><h3>Sans sous-traitance</h3><p>Le spécialiste qui prépare le devis suit personnellement la pose sur chantier.</p></div>
              </article>
              <article className="strength">
                <span className="strength-number">04</span>
                <div><h3>Traçabilité totale</h3><p>PV de pose, fiches produits, attestations et archivage.</p></div>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-pale" id="prestations">
          <div className="container">
            <SectionHeading
              index="03"
              eyebrow="Nos prestations"
              title="Neuf domaines, une seule signature."
              description="Un spécialiste expérimenté intervient rapidement à Saint-Prex et partout dans le canton de Vaud. Les classes indiquées dépendent du système homologué et de la configuration de l’ouvrage."
            />
            <div className="service-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-top">
                    <span className="service-icon"><ServiceIcon name={service.icon} /></span>
                    <span className="service-number">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <span className="service-rating">{service.rating}</span>
                  <p>{service.text}</p>
                  <a href="#contact" aria-label={`Demander un devis : ${service.title}`}>
                    En savoir plus <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section project-section" id="realisations">
          <div className="container">
            <SectionHeading
              index="04"
              eyebrow="Nos réalisations sur chantier"
              title="La protection incendie, en situation réelle."
              description="Quelques exemples de pose et de calfeutrement réalisés sur le terrain en Suisse romande."
            />
            <ProjectGallery
              projects={[
                {
                  image: "/chantier 1.jpeg",
                  alt: "Manchettes coupe-feu métalliques posées sur des conduites calorifugées",
                  badge: "MANCHETTES COUPE-FEU · AEAI",
                  title: "Manchettes coupe-feu métalliques",
                  description: "Pose homologuée AEAI sur conduites calorifugées et panneau enduit.",
                },
                {
                  image: "/chantier 2.jpeg",
                  alt: "Faisceaux de câbles et conduits dans une gaine technique avec calfeutrement coupe-feu",
                  badge: "EI 30 · EI 60 · EI 90",
                  title: "Calfeutrement de faisceaux de câbles",
                  description: "Étanchéité au feu EI 30 / EI 60 / EI 90 en gaine technique.",
                },
                {
                  image: "/chantier 3.jpeg",
                  alt: "Traversées coupe-feu réalisées avec plaque d’identification TI Rénovations",
                  badge: "POSE · IDENTIFICATION · SUIVI",
                  title: "Traversées & traçabilité TI Rénovations",
                  description: "Finition coupe-feu certifiée avec plaque d’identification officielle sur paroi.",
                },
                {
                  image: "/chantier 4.jpeg",
                  alt: "Rembourrage coupe-feu haute densité autour de passages électriques et d’un clapet de feu",
                  badge: "REMB. COUPE-FEU · GAINES",
                  title: "Rembourrage de gaines techniques",
                  description: "Calfeutrement haute densité autour de passages électriques et clapets coupe-feu.",
                },
              ]}
            />
          </div>
        </section>

        <section className="section section-pale" id="references">
          <div className="container">
            <SectionHeading
              index="05"
              eyebrow="Nos Réalisations & Références de confiance"
              title="Des chantiers exigeants, des interventions maîtrisées."
              description="Une expérience de terrain auprès d’acteurs industriels, immobiliers et de la construction dans le canton de Vaud."
            />
            <div className="reference-grid">
              {references.map((reference) => (
                <article className="reference-card" key={reference.number}>
                  <div className="reference-card-top">
                    <span className="reference-number">{reference.number}</span>
                    <span className="reference-location">{reference.location}</span>
                  </div>
                  <h3>{reference.title}</h3>
                  <p>{reference.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="peinture">
          <div className="container intumescent-grid">
            <div className="intumescent-copy">
              <SectionHeading
                index="06"
                eyebrow="Notre signature"
                title="Peinture intumescente : la protection invisible."
              />
              <p className="lead-copy">
                Une fine couche appliquée sur l’acier ou le bois se dilate
                jusqu’à <strong>50 fois son épaisseur</strong> sous l’effet de
                la chaleur. Elle forme une barrière isolante qui ralentit
                l’échauffement de la structure.
              </p>
              <p className="body-copy">
                Une résistance au feu R 30, R 60 ou R 90, sans surcharge ni
                encombrement. La structure reste lisible, l’espace préservé et
                la protection discrète.
              </p>
              <div className="rating-row">
                <span>R 30</span><span>R 60</span><span>R 90</span>
                <small>Résistances au feu selon le système retenu</small>
              </div>
            </div>
            <div className="application-panel">
              <p className="panel-overline">Deux techniques, le même niveau d’exigence</p>
              <article className="application-item">
                <span className="application-icon" aria-hidden="true">↗</span>
                <div><h3>Au rouleau</h3><p>Précision, retouches et finitions exigeantes. Idéal pour les détails et les zones accessibles.</p></div>
              </article>
              <article className="application-item">
                <span className="application-icon" aria-hidden="true">⌁</span>
                <div><h3>Par projection Airless</h3><p>Productivité élevée, grandes surfaces et charpentes industrielles.</p></div>
              </article>
              <a className="panel-link" href="#contact">Demander un devis pour votre structure <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="section method-section" id="methode">
          <div className="container">
            <SectionHeading
              index="07"
              eyebrow="Notre méthode"
              title="Conseils | Études | Réalisations."
              description="Un accompagnement concret sur site, de l’identification des points sensibles à la pose documentée."
            />
            <div className="method-grid">
              <article className="method-step">
                <span className="method-number">01</span>
                <h3>Conseils</h3>
                <ul><li>Déplacement sur site dans le canton de Vaud</li><li>Repérage des points sensibles</li><li>Recommandations pratiques</li></ul>
              </article>
              <article className="method-step">
                <span className="method-number">02</span>
                <h3>Études & devis</h3>
                <ul><li>Analyse technique des traversées et supports</li><li>Sélection des systèmes homologués AEAI</li><li>Solutions EI 30 / EI 60 / EI 90 adaptées</li><li>Devis détaillé et planification</li></ul>
              </article>
              <article className="method-step">
                <span className="method-number">03</span>
                <h3>Réalisations</h3>
                <ul><li>Mise en œuvre soignée par notre équipe, jusqu’à 8 ouvriers qualifiés</li><li>Contrôle des travaux réalisés</li><li>PV de pose</li><li>Dossier de traçabilité complet</li></ul>
              </article>
            </div>
            <p className="method-manifesto">Un seul interlocuteur, du premier relevé à la <em>réception des travaux.</em></p>
          </div>
        </section>

        <section className="section compliance-section" id="conformite">
          <div className="container">
            <SectionHeading
              index="08"
              eyebrow="Conformité"
              title="La conformité, sans compromis."
              description="Chaque détail documenté, chaque étape alignée sur les exigences applicables."
            />
            <div className="compliance-grid">
              <article><span>01</span><div><h3>Cadre normatif</h3><p>PPI AEAI 2015</p></div><b aria-hidden="true">↗</b></article>
              <article><span>02</span><div><h3>Produits homologués</h3><p>Solutions AEAI adaptées à l’ouvrage</p></div><b aria-hidden="true">↗</b></article>
              <article><span>03</span><div><h3>Assurance qualité</h3><p>DPI AEAI 11-15</p></div><b aria-hidden="true">↗</b></article>
              <article><span>04</span><div><h3>Traçabilité chantier</h3><p>Un dossier clair, complet et archivé</p></div><b aria-hidden="true">↗</b></article>
            </div>
          </div>
        </section>

        <section className="section section-pale differentiators-section" id="pourquoi">
          <div className="container">
            <SectionHeading
              index="09"
              eyebrow="Pourquoi TI Rénovations"
              title="La maîtrise du détail change tout."
            />
            <div className="reasons-grid">
              {reasons.map((reason, index) => (
                <article key={reason}><span>{String(index + 1).padStart(2, "0")}</span><p>{reason}</p></article>
              ))}
            </div>
            <div className="benefits-block" id="benefices">
              <div>
                <p className="eyebrow">10 / Vos bénéfices</p>
                <h2>Un bâtiment protégé.<br /><em>Un esprit tranquille.</em></h2>
              </div>
              <ul>
                <li><span>✓</span> Couverture d’assurance garantie*</li>
                <li><span>✓</span> Valeur du patrimoine préservée</li>
                <li><span>✓</span> Responsabilité juridique sécurisée</li>
                <li><span>✓</span> Un seul interlocuteur</li>
              </ul>
              <small>*Sous réserve des conditions de votre assureur.</small>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">11 / Contact & demande de devis</p>
              <h2>Un projet ou une mise en conformité dans le canton de Vaud ? Demandez votre devis.</h2>
              <p className="contact-intro">Décrivez votre chantier. Basé à Saint-Prex, votre interlocuteur dédié se déplace partout dans le canton de Vaud pour réaliser un relevé sur place et chiffrer les travaux à réaliser.</p>
              <div className="contact-details">
                <a href="tel:+41797749172"><span>Téléphone</span>+41 79 774 91 72 <b aria-hidden="true">↗</b></a>
                <a href="mailto:ti-renovations@bluewin.ch"><span>E-mail</span>ti-renovations@bluewin.ch <b aria-hidden="true">↗</b></a>
                <a href="https://maps.google.com/?q=Route+de+Rolle+13,+1162+Saint-Prex"><span>Adresse</span>Route de Rolle 13, 1162 Saint-Prex <b aria-hidden="true">↗</b></a>
              </div>
            </div>
            <AuditForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#accueil" aria-label="TI Rénovations, retour à l’accueil">
            <TiLogo />
          </a>
          <p>TI RÉNOVATIONS — PROTECTION INCENDIE | COMPARTIMENTAGE COUPE-FEU</p>
          <a className="back-top" href="#accueil">Retour en haut <span aria-hidden="true">↑</span></a>
        </div>
        <div className="container footer-legal">
          <span>© <CurrentYear /> TI Rénovations. Tous droits réservés.</span>
          <span>Société suisse · Saint-Prex, Vaud</span>
          <a href="mailto:ti-renovations@bluewin.ch?subject=Mentions%20l%C3%A9gales">Mentions légales</a>
        </div>
      </footer>
    </>
  );
}
