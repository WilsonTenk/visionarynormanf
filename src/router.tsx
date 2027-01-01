import { useSyncExternalStore } from 'react';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { BASE, pages } from './pages';
import type { Page } from './types';

export type Route = Page | 'not-found';

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

const readRoute = (): Route => {
  const path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  const match = (Object.keys(pages) as Page[]).find((p) => path === BASE + pages[p].path);
  return match ?? 'not-found';
};

// The app restores scroll itself, once the page it is going back to has rendered.
history.scrollRestoration = 'manual';
addEventListener('popstate', notify);

export const savedScroll = (): number => history.state?.y ?? 0;

export function navigate(page: Page) {
  history.replaceState({ ...history.state, y: scrollY }, '');
  history.pushState({ y: 0 }, '', BASE + pages[page].path);
  notify();
}

export const useRoute = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, readRoute);

interface PageLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: Page;
}

/** A real link, so it can be opened in a new tab, copied, and followed by search engines. */
export function PageLink({ to, onClick, ...rest }: PageLinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return <a {...rest} href={BASE + pages[to].path} onClick={handle} />;
}
