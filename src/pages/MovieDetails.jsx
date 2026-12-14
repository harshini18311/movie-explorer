import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock3, Star } from 'lucide-react';
import { getMovieDetails, imageUrl } from '../services/tmdb';
import { ErrorMessage, LoadingMessage } from '../components/StatusMessage';

export default function MovieDetails() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    getMovieDetails(movieId)
      .then((data) => { if (active) setMovie(data); })
      .catch((err) => { if (active) setError(err.message || 'Could not load this movie.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [movieId]);

  if (loading) return <div className="page-wrap"><LoadingMessage text="Loading movie details..." /></div>;
  if (error) return <div className="page-wrap"><ErrorMessage message={error} /><Link className="text-link" to="/">← Back to movies</Link></div>;
  if (!movie) return null;

  const backdrop = imageUrl(movie.backdrop_path, 'original');
  const poster = imageUrl(movie.poster_path, 'w500');
  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'Unknown year';

  return (
    <article className="details-page">
      <div className="details-backdrop" style={backdrop ? { backgroundImage: `linear-gradient(90deg, rgba(13,13,17,.98), rgba(13,13,17,.72), rgba(13,13,17,.85)), url(${backdrop})` } : {}}>
        <div className="details-inner page-wrap">
          <Link to="/" className="back-link"><ArrowLeft size={17} /> Back to discover</Link>
          <div className="details-layout">
            <div className="details-poster">{poster ? <img src={poster} alt={`${movie.title} poster`} /> : <div className="poster-placeholder">No poster</div>}</div>
            <div className="details-copy">
              <div className="eyebrow">MOVIE DETAILS</div>
              <h1>{movie.title}</h1>
              {movie.tagline && <p className="tagline">“{movie.tagline}”</p>}
              <div className="detail-meta">
                <span><CalendarDays size={16} /> {year}</span>
                {movie.runtime > 0 && <span><Clock3 size={16} /> {movie.runtime} min</span>}
                <span className="detail-rating"><Star size={16} fill="currentColor" /> {movie.vote_average?.toFixed(1) || 'N/A'} / 10</span>
              </div>
              <div className="detail-genres">{movie.genres?.map((genre) => <span key={genre.id}>{genre.name}</span>)}</div>
              <h2>Overview</h2>
              <p className="overview">{movie.overview || 'No overview is available for this movie.'}</p>
              {movie.credits?.cast?.length > 0 && <div className="cast-block"><h3>Top cast</h3><p>{movie.credits.cast.slice(0, 5).map((person) => person.name).join(' · ')}</p></div>}
              {movie.homepage && <a className="search-button inline-button" href={movie.homepage} target="_blank" rel="noreferrer">Official website ↗</a>}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}