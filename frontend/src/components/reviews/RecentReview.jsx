import React from 'react';
import { commentsUrl } from '../../lib/filmsync';
import Comment from './Comment';
import ReviewPoster from './ReviewPoster';

export default function RecentReview({ review, picture }) {
  const comments = review.comments ?? [];
  const link = commentsUrl(review.reviewId);
  return (
    <li>
      <div className="review-container">
        <div className="poster">
          <ReviewPoster review={review} />
        </div>
        <div className="review-info">
          <div className="review-user">
            <img className="review-user-img" src={picture} alt="User Image" />
            <p className="review-content">{review.reviewContent}</p>
          </div>
          <div className="rating-review">
            <span className="rating">{review.reviewRating}/5</span>
          </div>
          <div className="comments">
            <ul>
              {comments.slice(0, 3).map((comment) => (
                <Comment key={comment.id} comment={comment} preview />
              ))}
            </ul>
            {comments.length > 3 && (
              <a className="view-all" href={link}>
                View All Comments
              </a>
            )}
          </div>
          {comments.length <= 3 && (
            <a className="show-comment-input" href={link}>
              Leave a comment
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
