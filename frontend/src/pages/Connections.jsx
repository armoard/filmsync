import React from 'react';
import { Pagination } from '../components/Navigation';
import { userUrl } from '../lib/filmsync';

export default function Connections({ users, title, page, total }) {
  return (
    <div className="container">
      <div className="header">
        <h1 className="section-title">{title}</h1>
        <Pagination page={page} total={total} />
      </div>
      <ul className="user-list">
        {users.map((user) => (
          <li key={user.username}>
            <div className="user-info">
              <img src={user.profileUrl} alt="Profile Picture" className="profile-pic" />
              <div className="user-details">
                <a className="username" href={userUrl(user.username)}>
                  {user.username}
                </a>
                <p className="description">{user.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
