import React, { useState } from 'react';
import { request, useAction } from '../../lib/filmsync';
import EditIcon from './EditIcon';

export default function ProfileBio({ profile }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(profile.description ?? '');
  const [saved, setSaved] = useState(value);
  const action = useAction();
  function save() {
    action.run(async () => {
      await request('/api/user/edit/about-me', 'PUT', {
        aboutme: value.trim(),
        username: profile.username,
      });
      setSaved(value.trim());
      setEditing(false);
    });
  }
  return (
    <div id="about-me" className="box">
      <h2>About Me</h2>
      <div className="content">
        {editing ? (
          <>
            <textarea
              id="about-me-input"
              rows="3"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button id="about-save-button" disabled={action.busy} onClick={save}>
              Save
            </button>
          </>
        ) : (
          <p id="about-me-display">
            <span>{saved}</span>{' '}
            {profile.ownProfile && (
              <EditIcon label="Edit description" onClick={() => setEditing(true)} />
            )}
          </p>
        )}
        {action.error && (
          <p id="about-me-message" role="alert">
            {action.error}
          </p>
        )}
      </div>
    </div>
  );
}
