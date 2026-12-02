import React from 'react';

export default function FriendsReviews({ friends }) {
  return (
    <div id="friends-reviews">
      <h3>Some of your friends' opinions</h3>
      <ul>
        {friends.map((review, index) => (
          <li key={review.authorUsername + index}>
            <div className="author-info">
              <img
                className="profile-pic"
                src={review.profileUrl}
                alt="Author's profile picture"
              />
              <p>
                <strong>{review.authorUsername}</strong>
              </p>
            </div>
            <p className="rating">{review.rating}/5</p>
            <p>{review.content}</p>
          </li>
        ))}
      </ul>
      {!friends.length && (
        <p id="no-reviews-message">
          None of your friends has written a review. Be the first!.
        </p>
      )}
    </div>
  );
}
