import React from 'react';
import { createRoot } from 'react-dom/client';
import Welcome from './pages/Welcome';
import MovieSearch from './components/MovieSearch';
import Movie from './pages/Movie';
import Profile from './pages/Profile';
import { Navbar } from './components/Navigation';
import Reviews from './pages/Reviews';
import ReviewPage from './pages/ReviewPage';
import Social from './pages/Social';
import Connections from './pages/Connections';

const root = document.getElementById('filmsync')!;
const { page, name, picture, username, errorMessage } = root.dataset;
function read(id: string) {
  return JSON.parse(document.getElementById(id)!.textContent!);
}
const paging = {
  page: Number(root.dataset.currentPage),
  total: Number(root.dataset.totalPages),
};
function screen() {
  switch (page) {
    case 'welcome':
      return <Welcome />;
    case 'home':
      return (
        <>
          <div className="search-title">
            <h1>
              Welcome back, <span>{name}</span>...
            </h1>
            <h3>Want to see something new?</h3>
          </div>
          <div className="search-container">
            <MovieSearch />
          </div>
        </>
      );
    case 'movie-details':
      return (
        <Movie
          movie={read('movieDetails')}
          state={read('movieState')}
          friends={read('friendsReviews')}
        />
      );
    case 'profile':
      return <Profile profile={read('profile')} />;
    case 'review-page':
      return <ReviewPage item={read('review')} />;
    case 'all-reviews':
      return <Reviews reviews={read('reviews')} username={username} {...paging} />;
    case 'social':
      return <Social initialUsers={read('users')} />;
    case 'followers':
    case 'following':
      return (
        <Connections
          users={read('users')}
          title={page === 'followers' ? 'Followers' : 'Following'}
          {...paging}
        />
      );
    case '404':
      return (
        <>
          <h1>Error 404 - Page Not Found</h1>
          <p>{errorMessage || 'Page not found.'}</p>
          <a href="/home">Go back to Home</a>
        </>
      );
    case '500':
      return (
        <>
          <h1>500</h1>
          <p>Oops! Something went wrong on our end.</p>
          <a href="/home">Go Back to Home</a>
        </>
      );
    default:
      throw new Error('Unknown FilmSync page');
  }
}
createRoot(root).render(
  <>
    {name && <Navbar name={name} picture={picture} />} {screen()}
  </>
);
