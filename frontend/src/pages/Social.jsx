import { Pagination } from '../components/Navigation';
import React, { useEffect, useState } from 'react';
import { request, userUrl } from '../lib/filmsync';

export function Social({ initialUsers }) {
  const [input, setInput] = useState('');
  const [results, setResults] = useState(null);
  const query = input.trim();
  useEffect(()=>{
    if (!query) { setResults(null); return; }
    const abort = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const users = await request('/api/social/search','POST',{query},abort.signal);
        if (!abort.signal.aborted) setResults({ query, users });
      } catch(e) { if (!abort.signal.aborted) setResults({ query, users:[], error:e.message }); }
    },300);
    return () => { clearTimeout(timer); abort.abort(); };
  },[query]);
  const current = results?.query === query ? results : null;
  const users = current?.users ?? initialUsers.filter(user =>
    user.username.toLowerCase().includes(query.toLowerCase())
  );
  return <div className="container"><div className="text-wrapper"><h1>Connect and Explore</h1>
    <h3>Looking for someone who loves that obscure indie movie as much as you do? Start here.</h3></div>
    <div className="search-bar"><input id="searchInput" placeholder="Search for a user..." value={input} onChange={e=>setInput(e.target.value)}/></div>
    <div id="userList" className="profiles-grid" aria-live="polite" aria-busy={Boolean(query && !current)}>
      {query && !current && !users.length && <p role="status">Searching…</p>}
      {current?.error ? <p role="alert">{current.error}</p> : current && !users.length && <h3>No users found</h3>}
      <ul>{users.map(u=><li key={u.username}><div className="profile-container">
        <img src={u.profileUrl} alt="Profile Picture" className="profile-picture"/>
        <div className="profile-details"><div className="name-button"><span className="profile-username">{u.username}</span>
          <a className="profile-button" href={userUrl(u.username)}>Go to Profile</a></div>
          <p className="profile-description">{u.description}</p></div></div></li>)}</ul>
    </div></div>;
}

export function Connections({ users, title, page, total }) {
  return <div className="container"><div className="header"><h1 className="section-title">{title}</h1>
    <Pagination page={page} total={total}/></div><ul className="user-list">
      {users.map(u=><li key={u.username}><div className="user-info"><img src={u.profileUrl} alt="Profile Picture" className="profile-pic"/>
        <div className="user-details"><a className="username" href={userUrl(u.username)}>{u.username}</a>
          <p className="description">{u.description}</p></div></div></li>)}</ul></div>;
}
