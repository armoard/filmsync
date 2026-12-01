import { Pagination } from '../components/Navigation';
import React, { useState } from 'react';
import { commentsUrl, poster, request, useAction } from '../lib/filmsync';

export function ReviewPoster({ review, detail = false }) {
  return <a href={'/movie/' + review.movieId}><img src={poster(review.posterPath, detail ? 500 : 200)}
    alt="Movie Poster" className={detail ? 'review-poster' : undefined} /></a>;
}

export function Comment({ comment, preview = false }) {
  const { author, content } = comment;
  const photo = <img src={author.profileUrl} alt="Author Profile" className={preview ? undefined : 'comment-author-img'}/>;
  if (preview) return <li className="comment-container"><div className="comment-author-image">{photo}</div>
    <div className="comment-content"><span className="comment-author">{author.username}</span><p>{content}</p></div></li>;
  return <div className="comment-card">{photo}<div className="comment-details">
    <p className="comment-author-name">{author.username}</p><p className="comment-content">{content}</p>
  </div></div>;
}

export function RecentReview({ review, picture }) {
  const comments = review.comments ?? [];
  const link = commentsUrl(review.reviewId);
  return <li><div className="review-container">
    <div className="poster"><ReviewPoster review={review}/></div><div className="review-info">
      <div className="review-user"><img className="review-user-img" src={picture} alt="User Image"/>
        <p className="review-content">{review.reviewContent}</p></div>
      <div className="rating-review"><span className="rating">{review.reviewRating}/5</span></div>
      <div className="comments"><ul>{comments.slice(0,3).map(c => <Comment key={c.id} comment={c} preview/>)}</ul>
        {comments.length > 3 && <a className="view-all" href={link}>View All Comments</a>}</div>
      {comments.length <= 3 && <a className="show-comment-input" href={link}>Leave a comment</a>}
    </div></div></li>;
}

export function ReviewPage({ item }) {
  const { review, author } = item;
  const [content, setContent] = useState('');
  const action = useAction();
  function submit(e) {
    e.preventDefault();
    action.run(async () => {
      if (!content.trim()) throw new Error('Comment cannot be empty!');
      await request('/api/comment/upload/' + review.reviewId, 'POST', { content:content.trim(), reviewId:review.reviewId });
      location.reload();
    });
  }
  return <div className="main-container"><div className="review-section">
    <div className="review-header"><ReviewPoster review={review} detail/>
      <div className="review-details"><div className="review-author"><h2>Reviewed by: <span>{author}</span></h2></div>
        <div className="review-content"><p>{review.reviewContent}</p></div>
        <div className="rating"><span>{review.reviewRating}</span> / 5 <span>★</span></div></div></div>
    <div className="comments-section"><h3>Comments</h3>{(review.comments ?? []).map(c => <Comment key={c.id} comment={c}/>)}</div>
    <form className="comment-input" onSubmit={submit}>
      <textarea id="comment" placeholder="Write your comment here..." rows="4" value={content} onChange={e=>setContent(e.target.value)} required/>
      <button id="submit-comment" disabled={action.busy}>Submit Comment</button>
      {action.error && <p role="alert">{action.error}</p>}
    </form></div></div>;
}

export function Reviews({ reviews, username, page, total }) {
  return <div className="reviews-container"><h1>Reviews by <span>{username}</span></h1>
    {reviews.map(r=><div key={r.reviewId} className="review"><a className="review-link" href={commentsUrl(r.reviewId)}>
      <div className="review-poster"><img src={poster(r.posterPath)} alt="Movie Poster"/></div>
      <div className="review-details"><h2>{r.movieTitle}</h2><p className="review-rating">{r.reviewRating}/5 <span>★</span></p>
        <p className="review-content">{r.reviewContent}</p><p className="review-date">Created at: <span>{r.createdAt}</span></p>
      </div></a></div>)}<Pagination page={page} total={total} buttons/></div>;
}
