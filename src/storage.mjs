const analyticsKey = 'spacetospec-analytics-choice';
const eventKey = 'spacetospec-preview-events';
const events = {
  offer_view: ['floor-plan-capture', 'furniture-configurator', 'bill-of-materials-comparison', 'specification-export'],
  demo_start: ['walkthrough'],
  reviewer_interaction: ['source_opened', 'review_recorded', 'case_left_open', 'follow_up_recorded', 'export_downloaded'],
  pilot_cta: ['navigation', 'body'],
  pilot_request_qualified: ['operator_confirmed'],
};

export function readSession(key, fallback = null) {
  try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export function saveSession(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch { return false; }
}

export function clearSession(key) {
  try { sessionStorage.removeItem(key); } catch { /* Storage may be unavailable in preview. */ }
}

export function analyticsEnabled() {
  try { return localStorage.getItem(analyticsKey) === 'allow'; }
  catch { return false; }
}

export function setAnalytics(enabled) {
  try {
    localStorage.setItem(analyticsKey, enabled ? 'allow' : 'off');
    if (!enabled) localStorage.removeItem(eventKey);
    return true;
  } catch { return false; }
}

export function track(event, action) {
  if (!analyticsEnabled() || !events[event]?.includes(action)) return;
  const path = location.pathname;
  const surface = path.startsWith('/demo/') ? '/demo' : path;
  const variant = new URLSearchParams(location.search).get('variant');
  try {
    const records = JSON.parse(localStorage.getItem(eventKey) || '[]');
    records.push({ event, action, surface, ...(variant === 'A' || variant === 'B' ? { variant } : {}) });
    localStorage.setItem(eventKey, JSON.stringify(records.slice(-100)));
  } catch { /* Website interactions do not depend on analytics. */ }
}
