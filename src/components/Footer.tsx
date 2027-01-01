import { EMAIL, FACEBOOK_URL, scholarship } from '../content';
import { PageLink } from '../router';
import { Page } from '../types';
import { DonateButton } from './ui';

const pages: { id: Page; label: string }[] = [
  { id: 'about', label: 'About us' },
  { id: 'programs', label: 'Programs' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

const item = 'inline-flex min-h-11 items-center text-left text-white/80 underline-offset-4 hover:text-white hover:underline';

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-14 pt-20 pb-16 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-6">
          <h2 className="title-lg max-w-[14ch]">Ready to make a difference?</h2>
          <p className="mt-5 max-w-md text-lg text-white/80">
            Join thousands of supporters helping us transform communities across Ghana.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <DonateButton />
            <PageLink to="involved" className="btn btn-line-light">Volunteer or partner</PageLink>
          </div>
        </div>

        <ul className="lg:col-span-2 lg:col-start-7">
          {pages.map((p) => (
            <li key={p.id}><PageLink to={p.id} className={item}>{p.label}</PageLink></li>
          ))}
          {scholarship.open && <li><a href={scholarship.url} target="_blank" rel="noreferrer" className={item}>Apply for a scholarship</a></li>}
        </ul>

        <ul className="min-w-0 lg:col-span-4">
          <li><a href="tel:+233246154709" className={item}>+233 (0) 24 615 4709</a></li>
          <li><a href={`mailto:${EMAIL}`} className={`${item} [overflow-wrap:anywhere]`}>{EMAIL}</a></li>
          <li><a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className={item}>Facebook</a></li>
          <li className="flex min-h-11 items-center text-white/80">Ghana, West Africa</li>
        </ul>
      </div>
      <div className="wrap text-base text-white/70"><div className="border-t border-white/15 py-6">
        © {new Date().getFullYear()} Visionary Norman Foundation</div>
      </div>
    </footer>
  );
}
