function About() {
  const team = [
    { name: "Nouhaila Chnoui", role: "Documentation", initial: "N" },
    { name: "Meryem Mikdam", role: "Développeuse", initial: "M" },
    { name: "Khadija Abaida", role: "Testeuse", initial: "K" }
  ]

  return (
    <div className="about-page">

      {/* ── HERO ── */}
      <div className="about-hero">
        <h1>À propos de <span>BookShelf</span></h1>
        <p>
          Une application moderne de gestion de bibliothèque,
          construite avec passion par une équipe de développeurs.
        </p>
      </div>

      {/* ── MISSION + FEATURES ── */}
      <div className="about-grid">
        <div className="about-section">
          <h2>Notre mission</h2>
          <p>
            BookShelf est née d'une idée simple : rendre la gestion de livres
            accessible, rapide et agréable. Que vous soyez bibliothécaire,
            étudiant ou simple passionné de lecture, notre plateforme vous offre
            tous les outils nécessaires pour organiser et explorer votre collection
            en toute simplicité.
          </p>
        </div>

        <div className="about-section">
          <h2>Fonctionnalités clés</h2>
          <ul>
            <li>Catalogue de livres avec images et descriptions</li>
            <li>Organisation par catégories personnalisables</li>
            <li>Ajout, modification et suppression de livres</li>
            <li>Suggestions de livres similaires</li>
            <li>Interface responsive — mobile & desktop</li>
            <li>API REST connectée à MongoDB</li>
          </ul>
        </div>
      </div>

      <div className="tech-stack">
        <h2>Catégories disponibles</h2>
        <div className="tech-tags">
          {[
           "Romans","Développement personnel","Informatique & Programmation","Histoire",
      "Science","Art & Design","Business & Finance","Éducation","Biographies","Philosophie",
      "Religion","Langues"
          ].map(tech => (
            <span className="tech-tag" key={tech}>{tech}</span>
          ))}
        </div>
      </div>

      {/* ── TEAM ── */}
      <div className="team-section">
        <h2>L'équipe de développement</h2>
        <p>développeurs passionnés derrière ce projet</p>

        <div className="team-grid">
          {team.map((member) => (
            <div className="team-card" key={member.name}>
              <div className="team-avatar">{member.initial}</div>
              <h3>{member.name}</h3>
              <span>{member.role}</span>
            </div>
          ))}
        </div>
      </div>


    </div>
  )
}

export default About
