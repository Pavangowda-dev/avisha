import { useSyncExternalStore } from 'react';
import { hashParts } from '../content';

/* The URL hash is the router: "#spec-projects" is a channel, "#spec-projects/brand-one"
   is a page inside it. pushState doesn't fire an event, so navigate() announces it. */
const EVENT = 'avisha:navigate';

export function navigate(hash: string) {
  const url = hash || window.location.pathname + window.location.search;
  if (hash === window.location.hash || (!hash && !window.location.hash)) return;
  history.pushState(null, '', url);
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener('popstate', cb);
  window.addEventListener('hashchange', cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener('popstate', cb);
    window.removeEventListener('hashchange', cb);
  };
}

/** the page inside the current channel ("" when on the channel itself) */
export function useSubPage(): string {
  return useSyncExternalStore(
    subscribe,
    () => hashParts(window.location.hash)[1],
    () => '',
  );
}

export function useRouteHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash, () => '');
}
