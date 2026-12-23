import React, { lazy, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import './styles.css';
import './motion.css';
import './story.css';
import { getContent } from './store';
import { useRoute } from './router';
import { Home } from './Home';
import './kromo.css';
import './smooth.css';
import { applyPageMeta } from './seo';
import { LanguageProvider, useLang } from './i18n';
const Admin=lazy(()=>import('./Admin'));
function App(){
  const {path,search}=useRoute();
  const {lang}=useLang();
  const [content,setContent]=useState(getContent);
  useEffect(()=>{const sync=()=>setContent(getContent());window.addEventListener('storage',sync);window.addEventListener('orbit-content',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('orbit-content',sync);};},[]);
  useEffect(()=>{applyPageMeta(content,path,lang);},[path,content,lang]);
  return path==='/admin'?<Suspense fallback={<div className="app-loading">Opening admin…</div>}><Admin content={content}/></Suspense>:<Home content={content} path={path} search={search}/>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><LanguageProvider><App/></LanguageProvider></React.StrictMode>);
