import React, { useState } from 'react';
import { poster, request, useAction } from '../lib/filmsync';

export default function Movie({ movie, state, friends }) {
  const [favorite, setFavorite] = useState(state.favorite);
  const [reviewed, setReviewed] = useState(state.reviewed);
  const [editing, setEditing] = useState(!state.reviewed);
  const [rating, setRating] = useState(state.reviewRating || 0);
  const [hover, setHover] = useState(0);
  const [content, setContent] = useState(state.reviewContent || '');
  const favoriteAction = useAction();
  const save = useAction();
  const movieId = String(movie.id);
  function toggle() {
    favoriteAction.run(async () => {
      const url = '/api/movie/' + movieId;
      if (favorite) await request(url + '/unfavorite', 'DELETE');
      else await request(url + '/favorite','POST',{movieId,title:movie.title,posterPath:movie.poster_path});
      setFavorite(!favorite);
    });
  }
  function submit(e) {
    e.preventDefault();
    save.run(async () => {
      if (!rating) throw new Error('Please select a rating.');
      if (!content.trim()) throw new Error('Please write a review.');
      const body = {movieId, reviewContent:content.trim(), reviewRating:rating};
      if (reviewed) await request('/api/review/edit/' + movieId,'PUT',body);
      else await request('/api/review/upload','POST',{...body, movieTitle:movie.title, poster_path:movie.poster_path});
      setReviewed(true); setEditing(false);
    });
  }
  return <><div id="movie-poster"><img src={poster(movie.poster_path,500)} alt="Movie Poster"/>
    <div id="favorite-container" role="button" tabIndex={0} aria-pressed={favorite}
      className={'favorite-container' + (favorite ? ' favorited':'')} onClick={toggle}
      onKeyDown={e=>{if (['Enter',' '].includes(e.key)) {e.preventDefault();toggle();}}}>
      <i className="fa-solid fa-heart"/> <span>{favorite ? 'Unmark as Favorite':'Mark as Favorite'}</span>
      {favoriteAction.error && <div id="favorite-error-message" className="error-message" role="alert">{favoriteAction.error}</div>}
    </div></div>
    <div id="movie-summary"><h2>{movie.title}</h2><h1><span>{movie.release_date}</span></h1><p>{movie.overview}</p>
      <div id="movie-rating"><div className="stars" onMouseLeave={()=>setHover(0)}>
        {[1,2,3,4,5].map(n=><span key={n} role="button" aria-label={n+' stars'} tabIndex={editing ? 0 : -1}
          className={'star ' + (n <= (hover || rating) ? 'highlight':'empty')}
          onMouseEnter={()=>editing && setHover(n)} onClick={()=>editing && setRating(n)}
          onKeyDown={e=>{if(editing && ['Enter',' '].includes(e.key)){e.preventDefault();setRating(n);}}}>★</span>)}
      </div><form id="review-form" onSubmit={submit}>
        <textarea id="user-review" placeholder="Write your review here..." rows="6" disabled={!editing || save.busy}
          value={content} onChange={e=>setContent(e.target.value)}/>
        {editing ? <button id={reviewed?'submit-changes-button':'submit-button'} disabled={save.busy}>{reviewed?'Submit Changes':'Submit'}</button>
          : <button id="edit-button" type="button" onClick={e=>{e.preventDefault();setEditing(true);}}>Edit</button>}
        {save.error && <div id="error-message-container" role="alert"><p id="error-message">{save.error}</p></div>}
      </form></div></div>
    <div id="friends-reviews"><h3>Some of your friends' opinions</h3><ul>
      {friends.map((r,i)=><li key={r.authorUsername + i}><div className="author-info"><img className="profile-pic" src={r.profileUrl} alt="Author's profile picture"/>
        <p><strong>{r.authorUsername}</strong></p></div><p className="rating">{r.rating}/5</p><p>{r.content}</p></li>)}
    </ul>{!friends.length && <p id="no-reviews-message">None of your friends has written a review. Be the first!.</p>}</div></>;
}

