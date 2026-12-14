import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { imageUrl } from '../services/tmdb';

export default function MovieCard({ movie }) {
  const poster = imageUrl(movie.poster_path);
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="poster-wrap">
        {poster ? <img src={poster} alt={`${movie.title} poster`} loading="lazy" /> : <div className="poster-placeholder">No poster</div>}
        <span className="rating"><Star size={13} fill="currentColor" /> {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</span>
      </div>
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date ? movie.release_date.slice(0, 4) : 'Release date unknown'}</p>
      </div>
    </Link>
  );
}