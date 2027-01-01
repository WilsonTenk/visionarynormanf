import { useEffect, useState } from 'react';
import { ListIcon, XIcon } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { LOGO } from '../content';
import { PageLink, type Route } from '../router';
import { Page } from '../types';
import { DonateButton } from './ui';

const links: { id: Page; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'involved', label: 'Get involved' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onWide = () => desktop.matches && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white">
      <div className="wrap flex h-18 items-center justify-between gap-3 lg:gap-6">
        <PageLink to="home" onClick={close} className="flex items-center gap-2.5 text-left" aria-label="Visionary Norman Foundation, home">
          <img src={LOGO} alt="" width={44} height={44} className="size-11 object-contain" />
          <span className="text-sm leading-[1.15] whitespace-nowrap max-[21.9rem]:hidden min-[24rem]:text-base min-[24rem]:leading-[1.1] font-semibold tracking-[-0.015em]">
            Visionary Norman<br />Foundation
          </span>
        </PageLink>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = route === link.id;
            return (
              <PageLink
                key={link.id}
                to={link.id}
                onClick={close}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex min-h-11 items-center rounded-full px-4 text-base font-medium transition-colors ${active ? 'text-ink' : 'text-muted hover:text-ink'}`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-mist"
                    transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </PageLink>
            );
          })}
        </nav>

        <DonateButton className="btn-pink max-lg:ml-auto max-lg:min-h-11 max-lg:px-4 min-[24rem]:max-lg:px-5" />

        <button
          className="-mr-2.5 -ml-3 flex shrink-0 size-12 items-center justify-center rounded-full lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <XIcon size={26} /> : <ListIcon size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.25 }}
            className="wrap absolute inset-x-0 top-[calc(4.5rem-1px)] flex h-[calc(100dvh-4.5rem+1px)] flex-col overflow-y-auto bg-white pt-4 pb-8 lg:hidden"
          >
            {links.map((link) => (
              <PageLink
                key={link.id}
                to={link.id}
                onClick={close}
                aria-current={route === link.id ? 'page' : undefined}
                className={`border-b border-line py-4 text-left text-3xl font-semibold tracking-[-0.025em] ${route === link.id ? 'text-pink' : 'text-ink'}`}
              >
                {link.label}
              </PageLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
