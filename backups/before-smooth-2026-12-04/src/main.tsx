import React, { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import './styles.css';
import './motion.css';
import './story.css';
import { getContent } from './store';
import { getRoute } from './navigation';
import { Home } from './Home';
import './kromo.css';
const Admin=lazy(()=>import('./Admin'));
const titles:Record<string,string>={'/':'Development & Digital Marketing','/services':'Our Services','/software':'Our Software','/clients':'Clients & Ventures','/about':'About Us','/contact':'Contact Us','/admin':'Admin'};
function App(){
  const [path,setPath]=useState(getRoute);
  const [content,setContent]=useState(getContent);
  useEffect(()=>{const sync=()=>setPath(getRoute());window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync);},[]);
  useEffect(()=>{const sync=()=>setContent(getContent());window.addEventListener('storage',sync);window.addEventListener('orbit-content',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('orbit-content',sync);};},[]);
  useEffect(()=>{document.title=`${content.name} — ${titles[path]||'Software project'}`;},[path,content.name]);
  return path==='/admin'?<Suspense fallback={<div className="app-loading">Opening admin…</div>}><Admin content={content}/></Suspense>:<Home content={content} path={path}/>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
