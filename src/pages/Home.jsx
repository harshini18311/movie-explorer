import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import { ErrorMessage, LoadingMessage } from '../components/StatusMessage';
import { getGenres, getPopularMovies, searchMovies } from '../services/tmdb';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = submittedQuery
        ? await searchMovies(submittedQuery)
        : await getPopularMovies();
      setMovies(data.results || []);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [submittedQuery]);

  useEffect(() => { loadMovies(); }, [loadMovies]);

  useEffect(() => {
    getGenres().then((data) => setGenres(data.genres || [])).catch(() => setGenres([]));
  }, []);

  const visibleMovies = useMemo(() => {
    if (selectedGenre === 'all') return movies;
    return movies.filter((movie) => movie.genre_ids?.includes(Number(selectedGenre)));
  }, [movies, selectedGenre]);

  function handleSearch(event) {
    event.preventDefault();
    setSelectedGenre('all');
    setSubmittedQuery(query.trim());
  }

  function clearSearch() {
    setQuery('');
    setSubmittedQuery('');
    setSelectedGenre('all');
  }

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={15} /> YOUR NEXT MOVIE NIGHT STARTS HERE</div>
          <h1>Stories worth<br /><span>staying in for.</span></h1>
          <p>Explore popular films, discover hidden gems, and find your next favourite movie.</p>
          <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} onClear={clearSearch} />
          <div className="hero-note"><Search size={14} /> Search thousands of movies</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle circle-one" /><div className="art-circle circle-two" />
          <div className="art-ticket"><span>NOW SHOWING</span><strong>YOUR<br />NEXT<br />FAVOURITE</strong><div className="ticket-line" /> <small>★★★★★</small></div>
        </div>
      </section>

      <section className="catalog page-wrap">
        <div className="section-heading">
          <div><div className="eyebrow muted">{submittedQuery ? 'SEARCH RESULTS' : 'CURATED FOR YOU'}</div><h2>{submittedQuery ? `Results for “${submittedQuery}”` : 'Popular right now'}</h2></div>
          <span className="result-count">{visibleMovies.length} titles</span>
        </div>
        <div className="genre-row">
          <button className={`genre-chip ${selectedGenre === 'all' ? 'active' : ''}`} onClick={() => setSelectedGenre('all')}>All movies</button>
          {genres.map((genre) => <button key={genre.id} className={`genre-chip ${selectedGenre === String(genre.id) ? 'active' : ''}`} onClick={() => setSelectedGenre(String(genre.id))}>{genre.name}</button>)}
        </div>
        {loading ? <LoadingMessage /> : error ? <ErrorMessage message={error} onRetry={loadMovies} /> : <MovieGrid movies={visibleMovies} />}
      </section>
    </div>
  );
}