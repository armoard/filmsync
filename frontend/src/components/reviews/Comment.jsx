import React from 'react';

export default function Comment({ comment, preview = false }) {
  const { author, content } = comment;
  const photo = (
    <img
      src={author.profileUrl}
      alt="Author Profile"
      className={preview ? undefined : 'comment-author-img'}
    />
  );
  if (preview)
    return (
      <li className="comment-container">
        <div className="comment-author-image">{photo}</div>
        <div className="comment-content">
          <span className="comment-author">{author.username}</span>
          <p>{content}</p>
        </div>
      </li>
    );
  return (
    <div className="comment-card">
      {photo}
      <div className="comment-details">
        <p className="comment-author-name">{author.username}</p>
        <p className="comment-content">{content}</p>
      </div>
    </div>
  );
}
