import React from 'react';

export default function EditIcon({ label, onClick }) {
  return (
    <button
      type="button"
      className="edit-icon react-edit"
      aria-label={label}
      onClick={onClick}
    >
      <i className="fa-solid fa-pen" />
    </button>
  );
}
