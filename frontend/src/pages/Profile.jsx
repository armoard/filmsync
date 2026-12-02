import React from 'react';
import { poster } from '../lib/filmsync';
import RecentReview from '../components/reviews/RecentReview';
import ProfilePicture from '../components/profile/ProfilePicture';
import ProfileIdentity from '../components/profile/ProfileIdentity';
import ProfileBio from '../components/profile/ProfileBio';
import ActivityChart from '../components/profile/ActivityChart';

export default function Profile({ profile }) {
  const favorites = profile.favoriteMovies ?? [];
  return (
    <>
      <div className="profile-container">
        <ProfilePicture profile={profile} />
        <ProfileIdentity profile={profile} />
      </div>
      <div className="main-content">
        <div id="favorite-movies" className="box">
          <h2>Favorite Movies</h2>
          <div className="content">
            <ul>
              {favorites.map((movie) => (
                <li
                  key={movie.movieId}
                  className="favorite-card"
                  style={{ backgroundImage: 'url("' + poster(movie.posterPath) + '")' }}
                >
                  <a
                    className="movie-link"
                    href={'/movie/' + movie.movieId}
                    aria-label={movie.title || 'View movie'}
                  />
                </li>
              ))}
              {Array.from({ length: Math.max(0, 5 - favorites.length) }, (_, i) => (
                <li className="empty-card" key={'empty-' + i} />
              ))}
            </ul>
          </div>
        </div>
        <ProfileBio profile={profile} />
        <ActivityChart months={profile.monthlyActivity ?? []} />
      </div>
      <div id="reviews" className="box">
        <h2>Latest Reviews</h2>
        <div className="content">
          <ul>
            {(profile.lastReviews ?? []).map((review) => (
              <RecentReview
                key={review.reviewId}
                review={review}
                picture={profile.profilePictureUrl}
              />
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
