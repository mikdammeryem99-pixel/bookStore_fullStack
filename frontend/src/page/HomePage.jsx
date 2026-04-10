import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">

        <div className="hero-content">

          <h1>
            Votre bibliothèque digitale, simple et puissante
          </h1>

          <p>
            Une solution moderne pour organiser, explorer et gérer tous vos livres
            en toute simplicité. Centralisez votre collection et accédez-y partout.
          </p>

          <div className="hero-buttons">
            <Link className="btn-primary" to="/books">
             Explorer les livres
            </Link>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="features">

        <div className="feature-card">
          <h3>Organisation intelligente</h3>
          <p>
            Classez vos livres par catégories et retrouvez-les instantanément.
          </p>
        </div>

        <div className="feature-card">
          <h3> Recherche rapide</h3>
          <p>
            Accédez à n'importe quel livre en quelques secondes grâce à une navigation fluide.
          </p>
        </div>

        <div className="feature-card">
          <h3>Gestion simplifiée</h3>
          <p>
            Ajoutez, modifiez et suivez votre collection بسهولة avec une interface moderne.
          </p>
        </div>

      </section>

      {/* STATS */}
      <section className="stats">

  <div className="stat-item">
    <h2>+1000</h2>
    <p>Livres gérés</p>
  </div>

  <div className="stat-item">
    <h2>+50</h2>
    <p>Catégories</p>
  </div>

  <div className="stat-item">
    <h2>100%</h2>
    <p>Expérience fluide</p>
  </div>

</section>

      {/* BONUS SECTION */}
      <section className="cta">

        <h2>
          Transformez votre manière de gérer vos livres 
        </h2>

        <p>
          Une plateforme rapide, intuitive et élégante pour tous les passionnés de lecture.
        </p>

        <Link className="btn-primary" to="/books">
           Commencer maintenant
        </Link>

      </section>

    </div>
  )
}

export default HomePage