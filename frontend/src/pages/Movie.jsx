import React from 'react';
import MoviePoster from '../components/movie/MoviePoster';
import MovieReviewForm from '../components/movie/MovieReviewForm';
import FriendsReviews from '../components/movie/FriendsReviews';

export default function Movie({ movie, state, friends }) {
  return (
    <>
      <MoviePoster movie={movie} initiallyFavorite={state.favorite} />
      <div id="movie-summary">
        <h2>{movie.title}</h2>
        <h1>
          <span>{movie.release_date}</span>
        </h1>
        <p>{movie.overview}</p>
        <MovieReviewForm movie={movie} state={state} />
      </div>
      <FriendsReviews friends={friends} />
    </>
  );
}
