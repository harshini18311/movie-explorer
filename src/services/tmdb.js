const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

async function request(endpoint, params = {}) {
  if (!API_KEY || API_KEY === 'your_tmdb_api_key_here') {
    throw new Error('TMDB API key is missing. Add your key to the .env file, then restart the dev server.');
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  url.search = new URLSearchParams({ api_key: API_KEY, language: 'en-US', ...params }).toString();

  const response = await fetch(url);
  if (!response.ok) {
    if (response.status === 401) throw new Error('TMDB rejected the API key. Check your VITE_TMDB_API_KEY value.');
    if (response.status === 429) throw new Error('Too many requests. Please wait a moment and try again.');
    throw new Error(`Could not load movie data (HTTP ${response.status}). Please try again.`);
  }
  return response.json();
}

export const imageUrl = (path, size = 'w500') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export const getPopularMovies = (page = 1) =>
  request('/movie/popular', { page: String(page) });

export const searchMovies = (query, page = 1) =>
  request('/search/movie', { query, page: String(page), include_adult: 'false' });

export const getGenres = () =>
  request('/genre/movie/list');

export const getMovieDetails = (id) =>
  request(`/movie/${id}`, { append_to_response: 'credits,videos' });