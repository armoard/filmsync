import React, { useState, useRef, useEffect } from 'react';
import { request, useAction } from '../../lib/filmsync';

export default function ProfilePicture({ profile }) {
  const input = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const upload = useAction();
  useEffect(() => {
    if (!file) {
      setPreview('');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  function confirm() {
    upload.run(async () => {
      const data = new FormData();
      data.append('file', file);
      await request('/api/user/picture', 'POST', data);
      location.reload();
    });
  }
  return (
    <>
      <div className="profile-picture">
        <img
          id="profile-pic"
          src={preview || profile.profilePictureUrl}
          alt="Profile Picture"
          onClick={() => input.current?.click()}
        />
        {profile.ownProfile && (
          <>
            <div
              className="icon-overlay"
              role="button"
              tabIndex={0}
              aria-label="Change picture"
              onClick={() => input.current.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter') input.current.click();
              }}
            >
              <i className="fa-solid fa-camera" />
            </div>
            <input
              id="file-input"
              ref={input}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setFile(e.target.files[0])}
            />
            {file && (
              <button id="confirm-button" disabled={upload.busy} onClick={confirm}>
                Confirm
              </button>
            )}
          </>
        )}
      </div>
      {upload.error && (
        <p id="upload-message" role="alert">
          {upload.error}
        </p>
      )}
    </>
  );
}
