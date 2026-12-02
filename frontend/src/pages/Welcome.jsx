import React, { useState } from 'react';
import AuthDialog from '../components/auth/AuthDialog';

export default function Welcome() {
  const [mode, setMode] = useState(null);
  const [email, setEmail] = useState('');
  return (
    <>
      <div className="home-info">
        <header>
          <div className="login-button">
            <button id="login" onClick={() => setMode('login')}>
              SIGN IN
            </button>
          </div>
        </header>
        <h2>Welcome to FilmSync!</h2>
        <p>
          <strong>
            Discover movies, track what you've watched, and share your favorites with
            friends. Join a community of film lovers and start your cinematic journey today.
          </strong>
        </p>
        <button type="button" id="create-account" onClick={() => setMode('register')}>
          Get Started, it's free!
        </button>
      </div>
      {mode && (
        <AuthDialog
          key={mode}
          mode={mode}
          email={email}
          close={() => setMode(null)}
          advance={(next, address) => {
            setEmail(address);
            setMode(next);
          }}
        />
      )}
    </>
  );
}
