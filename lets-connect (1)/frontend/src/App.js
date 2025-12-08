import React, { useState, useEffect } from 'react';

const API = 'http://localhost:5000/api';

function Login({onLogin}){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault();
    const res = await fetch(API+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
    const data = await res.json();
    if(data.token){ localStorage.setItem('token', data.token); onLogin(data.user); }
    else alert(data.msg || 'Login failed');
  }
  return (<form onSubmit={submit}><h3>Login</h3><input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)}/><br/><input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)}/><br/><button>Login</button></form>);
}

function Register(){ const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault();
    const res = await fetch(API+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,password})});
    const data = await res.json();
    if(data.token){ localStorage.setItem('token', data.token); window.location.reload(); } else alert(data.msg || 'Register failed');
  }
  return (<form onSubmit={submit}><h3>Register</h3><input placeholder='name' value={name} onChange={e=>setName(e.target.value)}/><br/><input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)}/><br/><input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)}/><br/><button>Register</button></form>);
}

function CreatePost({onPosted}){ const [text,setText]=useState('');
  async function submit(e){ e.preventDefault();
    const token = localStorage.getItem('token'); if(!token){ alert('Login first'); return; }
    const res = await fetch(API+'/posts',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({text})});
    if(res.ok){ setText(''); onPosted(); }
    else alert('Error creating post');
  }
  return (<form onSubmit={submit}><textarea value={text} onChange={e=>setText(e.target.value)} placeholder='Say something...' /><br/><button>Post</button></form>);
}

function Post({p, refresh}){ const [liked,setLiked]=useState(false);
  useEffect(()=>{ const token = localStorage.getItem('token'); setLiked(p.likes?.some(l => l === (token? '': ''))); },[p]);
  async function toggleLike(){ const token = localStorage.getItem('token'); if(!token){ alert('Login first'); return; }
    await fetch(API+'/posts/like/'+p._id,{method:'PUT',headers:{'Authorization':'Bearer '+token}}); refresh();
  }
  return (<div style={{border:'1px solid #ddd',padding:10,margin:10}}><b>{p.user?.name||'Unknown'}</b><p>{p.text}</p><button onClick={toggleLike}>Like ({p.likes?.length||0})</button></div>);
}

export default function App(){
  const [user,setUser]=useState(null);
  const [posts,setPosts]=useState([]);
  async function load(){ const res = await fetch(API+'/posts'); setPosts(await res.json()); }
  useEffect(()=>{ load(); const token = localStorage.getItem('token'); if(token) { /* optionally decode or fetch user */ } },[]);
  return (<div style={{maxWidth:800,margin:'auto',padding:20}}>
    <h1>Let's Connect</h1>
    {!localStorage.getItem('token') ? <div style={{display:'flex',gap:20}}><Login onLogin={u=>setUser(u)}/><Register/></div> : <div><button onClick={()=>{localStorage.removeItem('token'); window.location.reload();}}>Logout</button></div>}
    <CreatePost onPosted={load}/>
    <h2>Feed</h2>
    {posts.map(p=> <Post key={p._id} p={p} refresh={load}/>)}
  </div>);
}
