import React from 'react';
import { userUrl } from '../lib/filmsync';

export function Navbar({ name, picture }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="/home" className="navbar-logo">
          <img src="/images/logo.png" alt="MoviesFm Logo" />
        </a>
        <div className="navbar-content">
          <ul className="navbar-links">
            <li>
              <a href="/home">Home</a>
            </li>
            <li>
              <a href="/social">Social</a>
            </li>
            <li>
              <a href={userUrl(name)}>Profile</a>
            </li>
          </ul>
          <div className="navbar-user-info">
            <span className="navbar-username">{name}</span>
            <img src={picture} alt="Profile Picture" className="navbar-profile-pic" />
            <form action="/logout" method="post" className="navbar-logout-form">
              <button className="navbar-logout-button">Logout</button>
            </form>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Pagination({ page, total, buttons = false }) {
  function control(target, label, css) {
    const url = new URL(location.href);
    url.searchParams.set('page', String(target));
    return buttons ? (
      <button onClick={() => location.assign(url)}>{label}</button>
    ) : (
      <a className={css} href={url.pathname + url.search}>
        {label}
      </a>
    );
  }
  return (
    <div className="pagination">
      {page > 0 && control(page - 1, 'Previous', 'prev')}
      <span className="page-info">
        Page {total ? page + 1 : 0} of {total}
      </span>
      {page + 1 < total && control(page + 1, 'Next', 'next')}
    </div>
  );
}
