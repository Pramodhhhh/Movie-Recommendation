import React from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ favoritesCount, watchlistCount }) => {
  return (
    <nav className="navbar">
      <h1 className="logo">
        <Link to="/home" className="home-link">🎬 Movie Search</Link>
      </h1>
      
      <ul className="nav-links">
        <li>
          <NavLink to="/favorites" className={({ isActive }) => (isActive ? "active" : "")}>
            ❤️ Favorites ({favoritesCount})
          </NavLink>
        </li>
        <li>
          <NavLink to="/watchlist" className={({ isActive }) => (isActive ? "active" : "")}>
            📺 Watchlist ({watchlistCount})
          </NavLink>
        </li>
        <li>
          <NavLink to="/signin" className={({ isActive }) => (isActive ? "active signup-link" : "signup-link")}>
            📝 Log Out
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
