import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

/** What appears, and how. Earlier rules win when an element matches more than one. */
const rules: [string, string][] = [
  ['.product-image-link, .founder-portrait, .project-large-preview', 'wipe'],
  ['.section-title-row h2, .founders-intro h2, .about-process > h2, .about-promises > h2, .bottom-cta h2, .workspace-lead h2, .showcase-copy h3, .group-title h2, .contact-guide h2', 'title'],
  ['.service-card, .software-card, .review-sample, .promise, .company-feature, .founder-card, .home-service-group .service-group-title, .how-pick li, .help-card', 'pop'],
  ['.workflow-window.workflow-enquiry, .showcase-copy, .company-monogram', 'left'],
  ['.workflow-window.workflow-saved, .contact-form-panel, .project-description-block > div:last-child', 'right'],
  ['.section-description, .section-title-row > p, .section-title-row > a, .section-title-row > svg, .founders-intro p, .bottom-cta p, .cta-actions .button, .workspace-lead p, .workspace-lead a, .workspace-icon, .hero-device, .client-ticker, .home-companies > .simple-link, .reviews-disclosure, .contact-guide > div, .contact-guide > a, .footer-top > div, .portfolio-toolbar, .public-preview-caption, .check-list li, .process-heading-mark, .need-row, .group-title p, .group-title > span, .journey-status, .demo-task, .project-description-block > div:first-child > h2', 'up'],
];

/** Everything below the page heading animates in as it scrolls into view. CSS runs the motion. */
export function useReveal(root: RefObject<HTMLElement | null>, key: string, enabled: boolean) {
  useLayoutEffect(() => {
    const host = root.current;
    if (!host || !enabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nodes: HTMLElement[] = [];
    for (const [selector, kind] of rules) host.querySelectorAll<HTMLElement>(selector).forEach(node => {
      if (node.dataset.rv === undefined) { node.dataset.rv = kind; nodes.push(node); }
    });
    const clear = (node: HTMLElement) => { delete node.dataset.rv; delete node.dataset.rvIn; node.style.removeProperty('--rv-delay'); };
    const finished = (event: AnimationEvent) => {
      const node = event.currentTarget as HTMLElement;
      if (event.target !== node || !event.animationName.startsWith('rv-')) return;
      node.removeEventListener('animationend', finished);
      clear(node);
    };
    const observer = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((entry, i) => {
          const node = entry.target as HTMLElement;
          observer.unobserve(node);
          node.style.setProperty('--rv-delay', `${Math.min(i, 7) * 85}ms`);
          node.addEventListener('animationend', finished);
          node.dataset.rvIn = '';
        });
    }, { rootMargin: '0px 0px -36px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => { observer.disconnect(); nodes.forEach(node => { node.removeEventListener('animationend', finished); clear(node); }); };
  }, [root, key, enabled]);
}
