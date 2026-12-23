// Direct-file previews use one HTML document for both the site and admin.
const directFile = location.protocol === 'file:';
export const homeHref = directFile ? './preview.html' : '/';
export const adminHref = directFile ? './preview.html?view=admin' : '/admin';
export function getRoute() {
  return directFile ? (new URLSearchParams(location.search).get('view') === 'admin' ? '/admin' : '/') : location.pathname;
}
