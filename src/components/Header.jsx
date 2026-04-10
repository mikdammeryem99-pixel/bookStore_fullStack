import { NavLink } from 'react-router-dom'
import { keycloak } from '../auth/keycloak'

function Header() {
  const isAuth = keycloak.authenticated

  return (
    <header>
      <h2 style={{ fontWeight: "600" }}>Book Store</h2>

      <nav>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/books">Livres</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/cart">Panier</NavLink>
      </nav>

      <div className="auth-btn">
        {!isAuth ? (
          <button onClick={() => keycloak.login()} className="btn">
            Login
          </button>
        ) : (
          <button onClick={() => keycloak.logout()} className="btn">
            Logout
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
