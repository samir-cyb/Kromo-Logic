import React, { Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import './styles.css';
import { getContent } from './store';
import { getRoute } from './navigation';
import { Home } from './Home';
const Admin = lazy(() => import('./Admin'));
function App() {
  const [path, setPath] = useState(getRoute);
  useEffect(() => { const listener = () => setPath(getRoute()); window.addEventListener('popstate', listener); return () => window.removeEventListener('popstate', listener); }, []);
  const [content, setContent] = useState(getContent);
  useEffect(() => { const sync = () => setContent(getContent()); window.addEventListener('storage',sync); window.addEventListener('orbit-content',sync); return () => {window.removeEventListener('storage',sync);window.removeEventListener('orbit-content',sync);}; },[]);
  useEffect(() => { document.title = `${content.name} — ${path.startsWith('/admin') ? 'Studio admin' : 'Built around your business'}`; },[content.name,path]);
  return path.startsWith('/admin') ? <Suspense fallback={<div className="app-loading">Opening your studio…</div>}><Admin content={content}/></Suspense> : <Home content={content}/>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
