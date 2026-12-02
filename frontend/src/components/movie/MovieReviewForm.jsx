import React, { useState } from 'react';
import { request, useAction } from '../../lib/filmsync';

export default function MovieReviewForm({ movie, state }) {
  const [reviewed, setReviewed] = useState(state.reviewed);
  const [editing, setEditing] = useState(!state.reviewed);
  const [rating, setRating] = useState(state.reviewRating || 0);
  const [hover, setHover] = useState(0);
  const [content, setContent] = useState(state.reviewContent || '');
  const save = useAction();
  const movieId = String(movie.id);
  function submit(e) {
    e.preventDefault();
    save.run(async () => {
      if (!rating) throw new Error('Please select a rating.');
      if (!content.trim()) throw new Error('Please write a review.');
      const body = { movieId, reviewContent: content.trim(), reviewRating: rating };
      if (reviewed) await request('/api/review/edit/' + movieId, 'PUT', body);
      else
        await request('/api/review/upload', 'POST', {
          ...body,
          movieTitle: movie.title,
          poster_path: movie.poster_path,
        });
      setReviewed(true);
      setEditing(false);
    });
  }
  return (
    <div id="movie-rating">
      <div className="stars" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((stars) => (
          <span
            key={stars}
            role="button"
            aria-label={stars + ' stars'}
            tabIndex={editing ? 0 : -1}
            className={'star ' + (stars <= (hover || rating) ? 'highlight' : 'empty')}
            onMouseEnter={() => editing && setHover(stars)}
            onClick={() => editing && setRating(stars)}
            onKeyDown={(e) => {
              if (editing && ['Enter', ' '].includes(e.key)) {
                e.preventDefault();
                setRating(stars);
              }
            }}
          >
            ★
          </span>
        ))}
      </div>
      <form id="review-form" onSubmit={submit}>
        <textarea
          id="user-review"
          placeholder="Write your review here..."
          rows="6"
          disabled={!editing || save.busy}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        {editing ? (
          <button
            id={reviewed ? 'submit-changes-button' : 'submit-button'}
            disabled={save.busy}
          >
            {reviewed ? 'Submit Changes' : 'Submit'}
          </button>
        ) : (
          <button
            id="edit-button"
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setEditing(true);
            }}
          >
            Edit
          </button>
        )}
        {save.error && (
          <div id="error-message-container" role="alert">
            <p id="error-message">{save.error}</p>
          </div>
        )}
      </form>
    </div>
  );
}
