import React from 'react';
import { Film, Clapperboard } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="CineScope home">
          <span className="brand-icon"><Clapperboard size={22} /></span>
          <span>CINE<span className="brand-accent">SCOPE</span></span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>Discover</NavLink>
          <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer"><Film size={15} /> TMDB</a>
        </nav>
      </div>
    </header>
  );
}