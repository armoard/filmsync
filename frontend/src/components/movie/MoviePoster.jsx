import React, { useState } from 'react';
import { poster, request, useAction } from '../../lib/filmsync';

export default function MoviePoster({ movie, initiallyFavorite }) {
  const [favorite, setFavorite] = useState(initiallyFavorite);
  const favoriteAction = useAction();
  const movieId = String(movie.id);
  function toggleFavorite() {
    favoriteAction.run(async () => {
      const url = '/api/movie/' + movieId;
      if (favorite) await request(url + '/unfavorite', 'DELETE');
      else
        await request(url + '/favorite', 'POST', {
          movieId,
          title: movie.title,
          posterPath: movie.poster_path,
        });
      setFavorite(!favorite);
    });
  }
  return (
    <div id="movie-poster">
      <img src={poster(movie.poster_path, 500)} alt="Movie Poster" />
      <div
        id="favorite-container"
        role="button"
        tabIndex={0}
        aria-pressed={favorite}
        className={'favorite-container' + (favorite ? ' favorited' : '')}
        onClick={toggleFavorite}
        onKeyDown={(e) => {
          if (['Enter', ' '].includes(e.key)) {
            e.preventDefault();
            toggleFavorite();
          }
        }}
      >
        <i className="fa-solid fa-heart" />{' '}
        <span>{favorite ? 'Unmark as Favorite' : 'Mark as Favorite'}</span>
        {favoriteAction.error && (
          <div id="favorite-error-message" className="error-message" role="alert">
            {favoriteAction.error}
          </div>
        )}
      </div>
    </div>
  );
}
