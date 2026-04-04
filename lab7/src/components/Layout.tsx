import React from "react";
import { Link, useLocation } from "react-router-dom";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path ? "active" : "";

  return (
    <div className="app-container">
      <header>
        <nav className="navbar">
          <div className="logo">API Demo SPA</div>
          <ul className="nav-menu">
            <li>
              <Link to="/" className={`nav-link ${isActive("/")}`}>
                Товары
              </Link>
            </li>
            <li>
              <Link to="/cats" className={`nav-link ${isActive("/cats")}`}>
                Котофакты
              </Link>
            </li>
            <li>
              <Link to="/advice" className={`nav-link ${isActive("/advice")}`}>
                Советы
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <main>{children}</main>

      <footer>
        <p>Лабораторная работа №7 | React + TypeScript | 2026</p>
      </footer>
    </div>
  );
};

export default Layout;
