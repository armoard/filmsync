import React, { useState } from 'react';
import { request, useAction } from '../lib/filmsync';
import Comment from '../components/reviews/Comment';
import ReviewPoster from '../components/reviews/ReviewPoster';

export default function ReviewPage({ item }) {
  const { review, author } = item;
  const [content, setContent] = useState('');
  const action = useAction();
  function submit(e) {
    e.preventDefault();
    action.run(async () => {
      if (!content.trim()) throw new Error('Comment cannot be empty!');
      await request('/api/comment/upload/' + review.reviewId, 'POST', {
        content: content.trim(),
        reviewId: review.reviewId,
      });
      location.reload();
    });
  }
  return (
    <div className="main-container">
      <div className="review-section">
        <div className="review-header">
          <ReviewPoster review={review} detail />
          <div className="review-details">
            <div className="review-author">
              <h2>
                Reviewed by: <span>{author}</span>
              </h2>
            </div>
            <div className="review-content">
              <p>{review.reviewContent}</p>
            </div>
            <div className="rating">
              <span>{review.reviewRating}</span> / 5 <span>★</span>
            </div>
          </div>
        </div>
        <div className="comments-section">
          <h3>Comments</h3>
          {(review.comments ?? []).map((comment) => (
            <Comment key={comment.id} comment={comment} />
          ))}
        </div>
        <form className="comment-input" onSubmit={submit}>
          <textarea
            id="comment"
            placeholder="Write your comment here..."
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button id="submit-comment" disabled={action.busy}>
            Submit Comment
          </button>
          {action.error && <p role="alert">{action.error}</p>}
        </form>
      </div>
    </div>
  );
}
