import { useLang } from './i18n';
import headerMark from './assets/kromo-header-orbit.svg';
import brandMark from './assets/kromo-mark.svg';

export default function Brand({ name, animated = false }: { name: string; animated?: boolean }) {
  const { t, hrefFor } = useLang();
  return <a className="brand" href={hrefFor('/')} aria-label={`${name} ${t('home', 'প্রথম পাতা')}`}>
    <img className="brand-mark" src={animated ? headerMark : brandMark} width="46" height="42" alt="" />
    <span className="kromo-wordmark" lang="en">{name === 'Kromo Logic' ? animated ? (
      <b className="header-brand-name" aria-hidden="true">
        {Array.from(name, (letter, i) => <span className={i >= 6 ? 'brand-letter accent' : 'brand-letter'} key={i} style={{ animationDelay: `${i * 85}ms` }}>{letter}</span>)}
      </b>
    ) : <>Kromo<span> Logic</span></> : name}<small>Engineered to Scale</small></span>
  </a>;
}
