import React from 'react';
import { commentsUrl, poster } from '../lib/filmsync';
import { Pagination } from '../components/Navigation';

export default function Reviews({ reviews, username, page, total }) {
  return (
    <div className="reviews-container">
      <h1>
        Reviews by <span>{username}</span>
      </h1>
      {reviews.map((review) => (
        <div key={review.reviewId} className="review">
          <a className="review-link" href={commentsUrl(review.reviewId)}>
            <div className="review-poster">
              <img src={poster(review.posterPath)} alt="Movie Poster" />
            </div>
            <div className="review-details">
              <h2>{review.movieTitle}</h2>
              <p className="review-rating">
                {review.reviewRating}/5 <span>★</span>
              </p>
              <p className="review-content">{review.reviewContent}</p>
              <p className="review-date">
                Created at: <span>{review.createdAt}</span>
              </p>
            </div>
          </a>
        </div>
      ))}
      <Pagination page={page} total={total} buttons />
    </div>
  );
}
