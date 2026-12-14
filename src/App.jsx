import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:movieId" element={<MovieDetails />} />
          <Route path="*" element={<div className="page-wrap"><h2>Page not found</h2><a className="text-link" href="/">Go home</a></div>} />
        </Routes>
      </main>
      <footer className="footer">CineScope · Discover something worth watching</footer>
    </div>
  );
}