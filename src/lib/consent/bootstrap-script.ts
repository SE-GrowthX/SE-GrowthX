// Runs before GTM loads. Must stay in sync with consentSignals() and readConsentCookie()
// in consent.ts. Plain ES5 so it runs without any bundling.
export const CONSENT_BOOTSTRAP_SCRIPT = `
window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
(function () {
  var saved = null;
  try {
    var match = document.cookie.match(/(?:^|; )sg_consent=([^;]*)/);
    if (match) saved = JSON.parse(decodeURIComponent(match[1]));
  } catch (e) { saved = null; }
  if (saved && saved.v !== 1) saved = null;
  var gpc = navigator.globalPrivacyControl === true;
  var analytics = !!(saved && saved.analytics);
  var marketing = !!(saved && saved.marketing) && !gpc;
  window.gtag('consent', 'default', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied',
    wait_for_update: 500
  });
})();
`;

export function gtmSnippet(containerId: string): string {
  return `
(function (w, d, s, l, i) {
  w[l] = w[l] || [];
  w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', ${JSON.stringify(containerId)});
`;
}
