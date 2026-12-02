import React from 'react';
import { poster } from '../../lib/filmsync';

export default function ReviewPoster({ review, detail = false }) {
  return (
    <a href={'/movie/' + review.movieId}>
      <img
        src={poster(review.posterPath, detail ? 500 : 200)}
        alt="Movie Poster"
        className={detail ? 'review-poster' : undefined}
      />
    </a>
  );
}
