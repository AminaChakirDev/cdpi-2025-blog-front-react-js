import { NavLink } from "react-router-dom";
import "./Header.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Header() {
  
  const { isLoggedIn, logout } = useContext(AuthContext);

  return (
    <header className="header">
      <nav className="header__nav">
        <div className="header__brand">MyBlog</div>
        <div className="header__links">
          <NavLink to="/" className="header__link">
            Accueil de mon app
          </NavLink>
          <NavLink to="/articles" className="header__link">
            Articles
          </NavLink>

          <>
            <NavLink to="/articles/new" className="header__link">
              Créer un article
            </NavLink>
          </>

          {isLoggedIn ? (
            <>
              <button onClick={logout}>Déconnexion</button>
            </>
          ) : (
            <>
              <NavLink to="/inscription" className="header__link">
                M'inscrire
              </NavLink>
              <NavLink to="/connexion" className="header__link">
                Me connecter
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
