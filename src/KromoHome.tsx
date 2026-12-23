import { ArrowUpRight, Workflow } from 'lucide-react';
import { useLang } from './i18n';

export function WorkspaceLead() {
  const { t, hrefFor } = useLang();
  return <div className="workspace-lead">
    <span className="workspace-icon"><Workflow size={25} aria-hidden="true" /></span>
    <h2>{t('See all your work in one screen.', 'আজ কী কী কাজ আছে, দেখুন।')}</h2>
    <p>{t('Orders, customers and daily tasks together. This is how it could look.', 'কত অর্ডার এল? কাকে ফোন করা বাকি? নিচের ছবিতে দেখুন, এই হিসাব ফোন বা কম্পিউটারে কেমন দেখায়।')}</p>
    <a className="simple-link" href={hrefFor('/services#automation')}>{t('About automatic work', 'কীভাবে সময় বাঁচাবেন, দেখুন')} <ArrowUpRight size={17} /></a>
  </div>;
}
