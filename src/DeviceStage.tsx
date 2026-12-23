import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useLang } from './i18n';

const loadSculpture = () => import('./Sculpture');
const Sculpture = lazy(loadSculpture);

/**
 * The 3D devices are the heaviest thing on the site. Their code is fetched after the page has settled,
 * and the scene is built in a quiet moment so the set-up cost never lands in the middle of a scroll.
 */
export default function DeviceStage({ ready }: { ready: boolean }) {
  const { t } = useLang();
  const host = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);

  useEffect(() => {
    if (!ready || mount) return;
    let lastInput = 0, timer = 0, idle = 0;
    const touched = () => { lastInput = performance.now(); };
    const events = ['scroll', 'wheel', 'touchmove', 'pointerdown', 'keydown'] as const;
    events.forEach(name => window.addEventListener(name, touched, { passive: true }));
    const prefetch = window.setTimeout(() => { void loadSculpture().catch(() => {}); }, 1400);
    const attempt = () => {
      if (performance.now() - lastInput < 400 || document.hidden) { timer = window.setTimeout(attempt, 200); return; }
      const build = () => setMount(true);
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(build, { timeout: 1200 });
      else build();
    };
    timer = window.setTimeout(attempt, 2200);
    // A visitor who reaches the section early gets the scene as soon as they pause.
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { clearTimeout(timer); timer = window.setTimeout(attempt, 120); } });
    observer.observe(host.current!);
    return () => {
      clearTimeout(prefetch); clearTimeout(timer); observer.disconnect();
      if (idle) window.cancelIdleCallback(idle);
      events.forEach(name => window.removeEventListener(name, touched));
    };
  }, [ready, mount]);

  const placeholder = <div className="device-loading">{t('Opening…', 'খোলা হচ্ছে…')}</div>;
  return <div className="hero-device" ref={host}>
    {mount ? <Suspense fallback={placeholder}><Sculpture /></Suspense> : placeholder}
    <small className="device-disclaimer">{t('Example screen', 'এমন দেখতে হবে')}</small>
  </div>;
}
