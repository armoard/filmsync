import React, { useEffect, useState } from 'react';

type Movie = { id: number; title: string };

export default function MovieSearch() {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<{
    query: string;
    movies: Movie[];
    failed?: boolean;
  } | null>(null);
  const query = input.trim();

  useEffect(() => {
    if (!query) {
      setResponse(null);
      return;
    }

    const controller = new AbortController();
    async function search() {
      try {
        const result = await fetch('/api/movie/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query }),
          signal: controller.signal,
        });
        if (!result.ok) throw new Error('Search failed');
        const movies: Movie[] = await result.json();
        if (!controller.signal.aborted) setResponse({ query, movies });
      } catch {
        if (!controller.signal.aborted) setResponse({ query, movies: [], failed: true });
      }
    }
    void search();
    return () => controller.abort();
  }, [query]);

  const current = response?.query === query ? response : null;
  const movies = current?.movies ?? [];
  return (
    <>
      <div className="input-wrapper">
        <input
          type="text"
          id="searchInput"
          aria-label="Search for a movie"
          placeholder="Search for a movie..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <i className="fas fa-search search-icon" aria-hidden="true"></i>
      </div>
      <div id="searchResults" className={movies.length ? 'results show' : 'results'}>
        {movies.map((movie) => (
          <div className="movie-item" key={movie.id}>
            <a href={'/movie/' + movie.id}>{movie.title}</a>
          </div>
        ))}
      </div>
      {current?.failed && (
        <p role="alert">An error occurred while fetching search results.</p>
      )}
    </>
  );
}
