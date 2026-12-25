import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, Menu, X, Check, BarChart3, Users, FileText, Package,
  CalendarDays, Wallet, ShieldCheck, Zap, Play, ChevronDown
} from "lucide-react";
import "./styles.css";


const features = [
  {
    icon: Users,
    title: "CRM & relation client",
    text: "Centralisez toutes vos informations clients dans un espace unique. Gérez vos contacts, identifiez vos opportunités commerciales, suivez vos prospects et conservez l'historique de vos échanges pour développer des relations durables et améliorer votre suivi commercial."
  },
  {
    icon: Zap,
    title: "Modulaire",
    text: "Construisez un environnement de travail adapté à votre activité. Activez uniquement les modules dont vous avez réellement besoin et désactivez les fonctionnalités inutilisées. Faites évoluer votre plateforme progressivement, sans surcharger votre interface ni compliquer vos opérations quotidiennes."
  },
  {
    icon: FileText,
    title: "Devis & facturation",
    text: "Simplifiez l'ensemble de votre processus commercial, de la création d'un devis jusqu'à son règlement. Générez des documents professionnels, transformez rapidement vos devis acceptés en factures, suivez les échéances de paiement et gardez une meilleure visibilité sur vos transactions."
  },
  {
    icon: Package,
    title: "Stocks & produits",
    text: "Maîtrisez vos produits, vos services et vos ressources depuis un catalogue centralisé. Consultez les quantités disponibles, suivez les mouvements de stock, identifiez les risques de rupture et organisez vos références pour faciliter la gestion quotidienne de votre activité."
  },
  {
    icon: BarChart3,
    title: "Pilotage d'activité",
    text: "Transformez vos données opérationnelles en informations utiles pour prendre de meilleures décisions. Consultez vos indicateurs clés, suivez l'évolution de votre chiffre d'affaires, analysez vos performances commerciales et obtenez une vue globale de la santé de votre entreprise."
  },
  {
    icon: CalendarDays,
    title: "Projets & agenda",
    text: "Planifiez et coordonnez vos activités depuis un espace de travail partagé. Créez des projets, attribuez des tâches, définissez des échéances et suivez leur progression. Gardez une vision claire des priorités et facilitez la collaboration entre les membres de votre équipe."
  },
  {
    icon: Wallet,
    title: "Gestion simplifiée",
    text: "Réunissez les informations essentielles de votre gestion quotidienne dans une interface intuitive. Suivez vos opérations, organisez vos dépenses, consultez vos mouvements financiers et réduisez la dispersion des informations entre plusieurs outils indépendants."
  },
  {
    icon: ShieldCheck,
    title: "Open source",
    text: "Misez sur la transparence et la liberté technologique. Accédez à un code source auditable, conservez la maîtrise de votre infrastructure et évitez la dépendance à un fournisseur unique. Une approche ouverte qui favorise la personnalisation, la sécurité et la contribution communautaire."
  },
  {
    icon: Play,
    title: "Prêt à l'emploi",
    text: "Démarrez rapidement grâce à des solutions de déploiement adaptées à différents environnements. Installez Doliizu sur Windows, Debian ou Ubuntu, déployez-le avec Docker ou découvrez ses fonctionnalités depuis une démonstration en ligne. Passez de la découverte à l'utilisation sans configuration interminable."
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#accueil" onClick={closeMenu} aria-label="Doliizu, accueil">
          <span className="brand-mark">d</span><span>doliizu<span className="brand-dot">.</span></span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">
          {menuOpen ? <X size={22}/> : <Menu size={22}/>}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#fonctionnalites" onClick={closeMenu}>Fonctionnalités</a>
          <a href="#avantages" onClick={closeMenu}>Pourquoi Doliizu</a>
          <a href="#tarifs" onClick={closeMenu}>Tarifs</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Demander une démo <ArrowRight size={16}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="accueil">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> L'essentiel de votre entreprise, au même endroit</div>
            <h1>Votre entreprise mérite une gestion <span>plus simple.</span></h1>
            <p className="hero-lead">Avec Doliizu, pilotez vos clients, vos ventes, vos projets et votre activité depuis une seule plateforme. Moins de dispersion, plus de maîtrise.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Découvrir Doliizu <ArrowRight size={18}/></a>
              <a className="button button-quiet" href="#fonctionnalites"><span className="play-icon"><Play size={13} fill="currentColor"/></span> Explorer les fonctionnalités</a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack"><span>AM</span><span>JD</span><span>SK</span><span>+</span></div>
              <div><strong>Une gestion plus fluide</strong><small>Pour les indépendants et les équipes ambitieuses</small></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Aperçu du tableau de bord Doliizu">
            <div className="visual-glow"></div>
            <div className="dashboard">
              <div className="dash-top">
                <div className="dash-brand"><span className="mini-mark">d</span> doliizu</div>
                <div className="dash-user"><span className="online"></span> Espace entreprise <span className="user-avatar">E</span></div>
              </div>
              <div className="dash-body">
                <aside className="dash-side">
                  <div className="side-active"><BarChart3 size={16}/> Vue d'ensemble</div>
                  <div><Users size={16}/> Clients</div><div><FileText size={16}/> Factures</div>
                  <div><Package size={16}/> Produits</div><div><CalendarDays size={16}/> Projets</div>
                </aside>
                <div className="dash-main">
                  <div className="dash-heading"><div><small>ESPACE DE TRAVAIL</small><h3>Bonjour, Eli 👋</h3><p>Voici ce qui se passe dans votre activité.</p></div><span className="period">30 derniers jours⌄</span></div>
                  <div className="metric-grid">
                    <div className="metric"><small>Chiffre d'affaires</small><strong>24 850 €</strong><em>↗ 12,8%</em><div className="sparkline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
                    <div className="metric"><small>Clients actifs</small><strong>128</strong><em>↗ 8,2%</em><div className="sparkline second"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
                  </div>
                  <div className="dash-lower">
                    <div className="activity"><div className="panel-title">Activité récente <span>Voir tout</span></div>
                      <div className="activity-row"><span className="activity-icon purple"><FileText size={15}/></span><div><b>Facture #FA-2026-042</b><small>Client : Studio Nova</small></div><strong>1 250 €</strong></div>
                      <div className="activity-row"><span className="activity-icon green"><Users size={15}/></span><div><b>Nouveau client</b><small>Atelier Horizon</small></div><label>Ajouté</label></div>
                      <div className="activity-row"><span className="activity-icon orange"><Check size={15}/></span><div><b>Projet terminé</b><small>Refonte du site web</small></div><label>Terminé</label></div>
                    </div>
                    <div className="goal"><div className="panel-title">Objectif mensuel</div><div className="goal-number">78<small>%</small></div><div className="progress"><span></span></div><small>Encore 6 900 € pour atteindre votre objectif.</small></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="float-card float-top"><span className="float-icon"><Zap size={17}/></span><div><b>Tout est connecté</b><small>Un seul espace de travail</small></div><Check size={17} className="float-check"/></div>
            <div className="float-card float-bottom"><span className="float-check-circle"><Check size={16}/></span><div><b>Facture payée !</b><small>Votre suivi reste à jour</small></div></div>
          </div>
        </section>

        <section className="trust-strip">
          <p>UN ESPACE DE GESTION PENSÉ POUR VOTRE QUOTIDIEN</p>
          <div><span><ShieldCheck size={17}/> Centralisé</span><span><Zap size={17}/> Simple à prendre en main</span><span><BarChart3 size={17}/> Pensé pour évoluer</span></div>
        </section>

        <section className="features section-wrap" id="fonctionnalites">
          <div className="section-heading">
            <div className="eyebrow">TOUT SOUS CONTRÔLE</div>
            <h2>Les bons outils. <span>Au bon endroit.</span></h2>
            <p>Les fonctions essentielles pour organiser votre entreprise sans multiplier les logiciels.</p>
          </div>
          <div className="feature-grid">
            {features.map(({icon: Icon, title, text}) => <article className="feature-card" key={title}>
              <div className="feature-icon"><Icon size={21}/></div><h3>{title}</h3><p>{text}</p><a href="#contact">En savoir plus <ArrowRight size={15}/></a>
            </article>)}
          </div>
        </section>

        <section className="benefits" id="avantages">
          <div className="benefit-inner section-wrap">
            <div className="benefit-copy">
              <div className="eyebrow light">PASSEZ À L'ÉTAPE SUIVANTE</div>
              <h2>Du temps pour votre métier. Pas pour jongler entre les outils.</h2>
              <p>Doliizu rassemble les informations importantes de votre activité pour vous aider à travailler avec méthode et à garder le cap.</p>
              <ul><li><Check size={17}/> Une vue d'ensemble de votre activité</li><li><Check size={17}/> Des informations mieux organisées</li><li><Check size={17}/> Des processus plus faciles à suivre</li></ul>
              <a className="button button-white" href="#contact">Parlons de vos besoins <ArrowRight size={17}/></a>
            </div>
            <div className="benefit-art">
              <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
              <div className="core-logo"><span className="brand-mark">d</span><b>doliizu</b></div>
              <div className="orbit-node node-a"><Users size={20}/></div><div className="orbit-node node-b"><FileText size={20}/></div>
              <div className="orbit-node node-c"><BarChart3 size={20}/></div><div className="orbit-node node-d"><Package size={20}/></div>
              <div className="art-caption">Une entreprise. Une vision claire.</div>
            </div>
          </div>
        </section>

        <section className="pricing section-wrap" id="tarifs">
          <div className="section-heading">
            <div className="eyebrow">UNE SOLUTION QUI VOUS RESSEMBLE</div>
            <h2>Commencez simplement.</h2>
            <p>Découvrez Doliizu et construisons ensemble une offre adaptée à votre organisation.</p>
          </div>
          <div className="pricing-card">
            <div><span className="pricing-tag">ACCÈS ANTICIPÉ</span><h3>Découverte Doliizu</h3><p>Pour découvrir la plateforme et définir les fonctionnalités utiles à votre activité.</p></div>
            <div className="price-value">Sur demande</div>
            <ul><li><Check size={16}/> Présentation personnalisée</li><li><Check size={16}/> Échange sur vos besoins</li><li><Check size={16}/> Informations sur les prochaines offres</li></ul>
            <a className="button button-primary" href="#contact">Demander une présentation <ArrowRight size={17}/></a>
            <small>Les tarifs et disponibilités seront annoncés prochainement.</small>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="section-wrap faq-inner">
            <div><div className="eyebrow">VOS QUESTIONS</div><h2>Vous voulez en savoir plus ?</h2><p>Quelques réponses pour mieux comprendre l'approche Doliizu.</p></div>
            <div className="faq-list">
              <details><summary>Qu'est-ce que Doliizu ? <ChevronDown size={18}/></summary><p>Doliizu est un projet de plateforme de gestion d'entreprise qui vise à réunir les outils essentiels : clients, ventes, facturation, produits et projets.</p></details>
              <details><summary>À qui s'adresse la plateforme ? <ChevronDown size={18}/></summary><p>Aux indépendants, petites entreprises et équipes qui souhaitent mieux organiser leur activité.</p></details>
              <details><summary>Doliizu est-il déjà disponible ? <ChevronDown size={18}/></summary><p>Cette page présente le projet. Contactez-nous pour connaître l'état du lancement et les possibilités de présentation.</p></details>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-card">
            <div><div className="eyebrow light">RESTONS EN CONTACT</div><h2>Prêt à simplifier votre gestion ?</h2><p>Laissez votre adresse e-mail pour recevoir des nouvelles de Doliizu et demander une présentation.</p></div>
            <form onSubmit={submit} className="contact-form">
              {submitted ? <div className="success-message"><Check size={19}/> Merci ! Votre adresse a bien été saisie. Connectez ce formulaire à votre service e-mail pour recevoir les demandes.</div> :
                <><label htmlFor="email">Votre adresse e-mail</label><div className="input-row"><input id="email" type="email" placeholder="vous@entreprise.com" value={email} onChange={e=>setEmail(e.target.value)} required/><button type="submit" aria-label="Envoyer"><ArrowRight size={20}/></button></div><small>Pas de spam. Juste des nouvelles utiles sur Doliizu.</small></>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#accueil"><span className="brand-mark">d</span><span>doliizu<span className="brand-dot">.</span></span></a>
        <p>La gestion d'entreprise, en plus simple.</p>
        <div><a href="#fonctionnalites">Fonctionnalités</a><a href="#avantages">À propos</a><a href="#contact">Contact</a></div>
        <small>© 2026 Doliizu. Tous droits réservés.</small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
