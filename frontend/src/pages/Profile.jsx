import React, { useEffect, useRef, useState } from 'react';
import { RecentReview } from './Reviews';
import { poster, request, useAction, userUrl } from '../lib/filmsync';

function ProfilePicture({ profile }) {
  const input = useRef(null);
  const [file, setFile] = useState(null);
  const [preview,setPreview] = useState('');
  const upload = useAction();
  useEffect(()=>{
    if (!file) { setPreview(''); return; }
    const url=URL.createObjectURL(file); setPreview(url);
    return ()=>URL.revokeObjectURL(url);
  },[file]);
  function confirm() {
    upload.run(async ()=>{
      const data = new FormData(); data.append('file', file);
      await request('/api/user/picture','POST',data); location.reload();
    });
  }
  return <><div className="profile-picture">
    <img id="profile-pic" src={preview || profile.profilePictureUrl} alt="Profile Picture" onClick={()=>input.current?.click()}/>
    {profile.ownProfile && <>
      <div className="icon-overlay" role="button" tabIndex={0} aria-label="Change picture" onClick={()=>input.current.click()}
        onKeyDown={e=>{if(e.key==='Enter')input.current.click();}}><i className="fa-solid fa-camera"/></div>
      <input id="file-input" ref={input} type="file" accept="image/*" hidden onChange={e=>setFile(e.target.files[0])}/>
      {file && <button id="confirm-button" disabled={upload.busy} onClick={confirm}>Confirm</button>}
    </>}</div>{upload.error && <p id="upload-message" role="alert">{upload.error}</p>}</>;
}

function Identity({ p }) {
  const [editing,setEditing] = useState(false);
  const [name,setName] = useState(p.username);
  const action = useAction();
  const username = encodeURIComponent(p.username);
  function saveName() {
    action.run(async ()=>{
      if (!name.trim()) throw new Error('Please enter a username.');
      await request('/api/user/edit/username/'+encodeURIComponent(name.trim()),'PUT');
      location.assign(userUrl(name.trim()));
    });
  }
  function follow() {
    action.run(async ()=>{
      if (p.osFollowing) await request('/api/user/unfollow/'+username,'DELETE');
      else await request('/api/user/follow/'+username,'PUT');
      location.reload();
    });
  }
  return <div className="profile-details"><div className="user-info">
    {editing ? <><input id="username-input" value={name} onChange={e=>setName(e.target.value)}/>
      <button id="save-button" disabled={action.busy} onClick={saveName}>Save</button></> :
      <span id="username-display" className="username">{p.username}</span>}
    {p.ownProfile ? <EditIcon label="Edit username" onClick={()=>setEditing(!editing)}/>
      : <button id="follow-button" onClick={follow} disabled={action.busy}>{p.osFollowing?'Unfollow':'Follow'}</button>}
    {p.followsYou && <span className="follows-you">Follows you</span>}
    {action.error && <p id="username-message" role="alert">{action.error}</p>}
    </div><div className="stats">{[
      ['Films',p.films,'/review/user/'],['Following',p.following,'/user/following/'],['Followers',p.followers,'/user/followers/']
    ].map(([label,count,base])=><span className="stat" key={label}><a href={base+username}><span>{count}</span> {label}</a></span>)}</div></div>;
}
function EditIcon({label,onClick}) {
  return <button type="button" className="edit-icon react-edit" aria-label={label} onClick={onClick}><i className="fa-solid fa-pen"/></button>;
}

function About({p}) {
  const [editing,setEditing] = useState(false);
  const [value,setValue] = useState(p.description ?? '');
  const [saved,setSaved] = useState(value);
  const action = useAction();
  function save() {
    action.run(async ()=>{
      await request('/api/user/edit/about-me','PUT',{aboutme:value.trim(),username:p.username});
      setSaved(value.trim()); setEditing(false);
    });
  }
  return <div id="about-me" className="box"><h2>About Me</h2><div className="content">
    {editing ? <><textarea id="about-me-input" rows="3" value={value} onChange={e=>setValue(e.target.value)}/>
      <button id="about-save-button" disabled={action.busy} onClick={save}>Save</button></> :
      <p id="about-me-display"><span>{saved}</span> {p.ownProfile && <EditIcon label="Edit description" onClick={()=>setEditing(true)}/>}</p>}
    {action.error && <p id="about-me-message" role="alert">{action.error}</p>}</div></div>;
}
function Activity({months}) {
  const canvas = useRef(null);
  useEffect(()=>{
    if (!window.Chart) return;
    const chart=new window.Chart(canvas.current,{
      type:'bar',data:{labels:months.map(m=>m.month),datasets:[{label:'Reviews per Month',data:months.map(m=>m.reviewsCount),
        backgroundColor:'rgba(75, 192, 192, 0.2)',borderColor:'rgba(75, 192, 192, 1)',borderWidth:1}]},
      options:{scales:{y:{beginAtZero:true}},plugins:{legend:{display:false}}}
    });
    return ()=>chart.destroy();
  },[months]);
  return <div id="chart" className="box"><h2>Activity</h2><div className="content"><canvas ref={canvas} id="activityChart" width="400" height="150"/></div></div>;
}
export default function Profile({p}) {
  const favorites=p.favoriteMovies ?? [];
  return <><div className="profile-container"><ProfilePicture profile={p}/><Identity p={p}/></div>
    <div className="main-content"><div id="favorite-movies" className="box"><h2>Favorite Movies</h2><div className="content"><ul>
      {favorites.map(m=><li key={m.movieId} className="favorite-card" style={{backgroundImage:'url("'+poster(m.posterPath)+'")'}}>
        <a className="movie-link" href={'/movie/'+m.movieId} aria-label={m.title || 'View movie'}/></li>)}
      {Array.from({length:Math.max(0,5-favorites.length)},(_,i)=><li className="empty-card" key={'empty-'+i}/>)}
    </ul></div></div><About p={p}/><Activity months={p.monthlyActivity ?? []}/></div>
    <div id="reviews" className="box"><h2>Latest Reviews</h2><div className="content"><ul>
      {(p.lastReviews ?? []).map(r=><RecentReview key={r.reviewId} review={r} picture={p.profilePictureUrl}/>)}
    </ul></div></div></>;
}
