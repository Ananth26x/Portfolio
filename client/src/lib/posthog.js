/**
 * Lazy PostHog telemetry wrapper.
 * Only loads posthog-js after browser idle when VITE_POSTHOG_KEY is configured,
 * keeping the main entry bundle lightweight (< 250 kB).
 */

let posthogClient = null;
let initScheduled = false;
let initPromise = null;
const pendingEvents = [];

function getPostHogKey() {
  return typeof import.meta.env?.VITE_POSTHOG_KEY === 'string'
    ? import.meta.env.VITE_POSTHOG_KEY.trim()
    : '';
}

function getPostHogHost() {
  const rawHost = import.meta.env?.VITE_POSTHOG_HOST;
  return typeof rawHost === 'string' && rawHost.trim()
    ? rawHost.trim()
    : 'https://us.i.posthog.com';
}

async function loadAndInit() {
  const key = getPostHogKey();
  if (!key) return null;
  if (posthogClient) return posthogClient;
  if (initPromise) return initPromise;

  initPromise = import('posthog-js')
    .then(({ default: posthog }) => {
      posthog.init(key, {
        api_host: getPostHogHost(),
        capture_pageview: true,
        autocapture: false,
        persistence: 'memory',
      });
      posthogClient = posthog;

      while (pendingEvents.length > 0) {
        const nextEvent = pendingEvents.shift();
        posthog.capture(nextEvent.name, nextEvent.properties);
      }
      return posthog;
    })
    .catch(() => null);

  return initPromise;
}

export function initPostHog() {
  if (typeof window === 'undefined' || initScheduled) return;
  if (!getPostHogKey()) return;

  initScheduled = true;

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(() => {
      void loadAndInit();
    }, { timeout: 2500 });
  } else {
    window.setTimeout(() => {
      void loadAndInit();
    }, 1200);
  }
}

export function trackEvent(eventName, properties = {}) {
  if (!getPostHogKey()) return;

  if (posthogClient) {
    posthogClient.capture(eventName, properties);
    return;
  }

  pendingEvents.push({ name: eventName, properties });
  if (!initScheduled) {
    initPostHog();
  }
}
