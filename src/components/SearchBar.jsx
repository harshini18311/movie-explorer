import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, onSubmit, onClear }) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <Search className="search-icon" size={20} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search for a movie..."
        aria-label="Search movies"
      />
      {value && <button type="button" className="clear-button" onClick={onClear} aria-label="Clear search"><X size={18} /></button>}
      <button className="search-button" type="submit">Search</button>
    </form>
  );
}