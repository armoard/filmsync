import React, { useState } from 'react';
import { request, useAction, userUrl } from '../../lib/filmsync';
import EditIcon from './EditIcon';

export default function ProfileIdentity({ profile }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.username);
  const action = useAction();
  const username = encodeURIComponent(profile.username);
  function saveName() {
    action.run(async () => {
      if (!name.trim()) throw new Error('Please enter a username.');
      await request('/api/user/edit/username/' + encodeURIComponent(name.trim()), 'PUT');
      location.assign(userUrl(name.trim()));
    });
  }
  function follow() {
    action.run(async () => {
      if (profile.osFollowing) await request('/api/user/unfollow/' + username, 'DELETE');
      else await request('/api/user/follow/' + username, 'PUT');
      location.reload();
    });
  }
  return (
    <div className="profile-details">
      <div className="user-info">
        {editing ? (
          <>
            <input
              id="username-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button id="save-button" disabled={action.busy} onClick={saveName}>
              Save
            </button>
          </>
        ) : (
          <span id="username-display" className="username">
            {profile.username}
          </span>
        )}
        {profile.ownProfile ? (
          <EditIcon label="Edit username" onClick={() => setEditing(!editing)} />
        ) : (
          <button id="follow-button" onClick={follow} disabled={action.busy}>
            {profile.osFollowing ? 'Unfollow' : 'Follow'}
          </button>
        )}
        {profile.followsYou && <span className="follows-you">Follows you</span>}
        {action.error && (
          <p id="username-message" role="alert">
            {action.error}
          </p>
        )}
      </div>
      <div className="stats">
        {[
          ['Films', profile.films, '/review/user/'],
          ['Following', profile.following, '/user/following/'],
          ['Followers', profile.followers, '/user/followers/'],
        ].map(([label, count, base]) => (
          <span className="stat" key={label}>
            <a href={base + username}>
              <span>{count}</span> {label}
            </a>
          </span>
        ))}
      </div>
    </div>
  );
}
