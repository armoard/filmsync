import React, { useEffect, useRef, useState } from 'react';
import { request, useAction } from '../lib/filmsync';

const forms = {
  login: {title:'Login', button:'Login', fields:[['email','Email','email'],['password','Password','password']]},
  register: {title:'Create Account', button:'Sign up', fields:[['email','Email','email'],['username','Username','text'],['password','Password','password']]},
  verification: {title:'Verify Your Account', button:'Send', fields:[['verificationCode','Enter Verification Code','text']]},
};

function AuthDialog({ mode, email, close, advance }) {
  const dialog = useRef(null);
  const action = useAction();
  const form = forms[mode];
  useEffect(()=>{ const el=dialog.current; el.showModal(); return ()=>el.close(); },[]);
  function submit(e) {
    e.preventDefault();
    const input = Object.fromEntries(new FormData(e.currentTarget));
    action.run(async ()=>{
      if (mode === 'verification') {
        await request('/auth/verify','POST',{ email, verificationCode:input.verificationCode });
        advance('login',email);
      } else if (mode === 'register') {
        await request('/auth/signup','POST',input);
        advance('verification',input.email);
      } else {
        await request('/auth/login','POST',input);
        location.assign('/home');
      }
    });
  }
  return <dialog ref={dialog} id={mode+'-dialog'} className="dialog-animate" onCancel={e=>{e.preventDefault();if(!action.busy)close();}}>
    <form onSubmit={submit}><h3><strong>{form.title}</strong></h3>
      {form.fields.map(([name,label,type])=>{
        const id=mode+'-'+(name==='verificationCode'?'code':name);
        return <div key={name} className="input-group"><label htmlFor={id}>{label}</label>
          <input id={id} name={name} type={type} required minLength={mode==='register' && name==='password' ? 6 : undefined} defaultValue={name==='email'?email:''}/></div>;
      })}
      {action.error && <span role="alert" className="error-message" style={{display:'block'}}>{action.error}</span>}
      <button type="submit" id={mode==="verification" ? "send-verification-button" : undefined} disabled={action.busy}>{form.button}</button>
      {action.busy && <div className="loading-spinner" style={{display:'block'}}><div className="loader"/></div>}
    </form></dialog>;
}
export default function Welcome() {
  const [mode,setMode] = useState(null);
  const [email,setEmail] = useState('');
  return <><div className="home-info"><header><div className="login-button"><button id="login" onClick={()=>setMode('login')}>SIGN IN</button></div></header>
    <h2>Welcome to FilmSync!</h2><p><strong>Discover movies, track what you've watched, and share your favorites with friends. Join a community of film lovers and start your cinematic journey today.</strong></p>
    <button type="button" id="create-account" onClick={()=>setMode('register')}>Get Started, it's free!</button></div>
    {mode && <AuthDialog key={mode} mode={mode} email={email} close={()=>setMode(null)} advance={(next,address)=>{setEmail(address);setMode(next);}}/>}</>;
}


