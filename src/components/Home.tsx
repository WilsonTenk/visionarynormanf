import { useState } from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react';
import { press, programs, scholarship } from '../content';
import { PageLink } from '../router';
import Hero from './Hero';
import Photo from './Photo';
import { ScholarshipButton, Stats } from './ui';

const stats = [
  { value: '500+', label: 'Students supported' },
  { value: '15+', label: 'Communities reached' },
  { value: '1,200+', label: 'Lives impacted' },
  { value: '10+', label: 'Programs running' },
];

const beliefs = [
  { title: 'Our mission', desc: 'To empower and uplift individuals by providing support, resources, and opportunities that create lasting change.' },
  { title: 'Our vision', desc: 'A world rooted in equity, dignity, and sustainable development where every community thrives.' },
  { title: 'Our values', desc: 'Integrity, compassion, excellence, and a commitment to community-led solutions that endure.' },
];

const news = [
  { date: 'August 2025', title: '2025/2026 scholarship applications', desc: scholarship.open ? 'Applications are open. Students are encouraged to apply for support.' : 'Applications ran from 30 August to 30 September 2025 and are now closed. The next round will be in 2027.', photo: 'sch flyer.jpg', position: '50% 0%' },
  { date: 'September 2024', title: 'Outreach at Kyeaboso', desc: 'We equipped students with essential supplies and conducted vision screenings.', article: press[0], photo: 'vnf 5.jpeg', position: '50% 50%' },
  { date: 'February 2024', title: 'Feed the Street Cape Coast', desc: 'Our food distribution initiative provided meals to over 800 vulnerable people across Cape Coast.', article: press[1], photo: 'fts 1.jpg', position: '50% 25%' },
] as const;

const testimonials = [
  { name: 'Sarah Johnson', role: 'Scholarship recipient', quote: "The scholarship from Visionary Norman Foundation changed my life. I'm now the first in my family to attend university, pursuing medicine." },
  { name: 'Michael Thompson', role: 'Volunteer', quote: 'Volunteering with this foundation has been incredibly rewarding. Seeing the direct impact on youth keeps me motivated every day.' },
  { name: 'Dr. Lisa Williams', role: 'Community partner', quote: 'Our partnership with VNF allowed us to extend our community health initiatives to reach twice as many people as before.' },
];

const requirements = [
  'Admitted to a recognized local tertiary institution',
  'Demonstrated financial need',
  'Application completed accurately and submitted on time',
];

function ProgramPicker() {
  const [active, setActive] = useState(0);
  return (
    <>
      {/* Small screens: every program with its photo */}
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:hidden">
        {programs.map((p) => (
          <article key={p.title}>
            <Photo name={p.photo} position={p.position} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[3/2] w-full rounded-2xl object-cover" />
            <h3 className="title-sm mt-4">{p.title}</h3>
            <p className="mt-1.5 text-muted">{p.short}</p>
          </article>
        ))}
      </div>

      {/* Large screens: pointing at a program shows its photo */}
      <div className="hidden grid-cols-12 items-stretch gap-12 lg:grid">
        <ul className="col-span-6 flex flex-col justify-between">
          {programs.map((p, i) => (
            <li key={p.title}>
              <PageLink
                to="programs"
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`flex w-full items-center justify-between gap-4 border-b py-5 text-left text-3xl font-semibold tracking-[-0.025em] transition-colors duration-200 ${i === active ? 'border-ink text-ink' : 'border-line text-[#6b7890]'}`}
              >
                {p.title}
                <ArrowRightIcon size={26} className={`shrink-0 transition-opacity duration-200 ${i === active ? 'opacity-100' : 'opacity-0'}`} />
              </PageLink>
            </li>
          ))}
        </ul>
        <div className="col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist">
            {programs.map((p, i) => (
              <Photo key={p.title} name={p.photo} position={p.position} sizes="640px" className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${i === active ? 'opacity-100' : 'opacity-0'}`} />
            ))}
          </div>
          <p className="mt-5 min-h-14 max-w-lg text-lg text-muted">{programs[active].short}</p>
        </div>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section className="wrap section">
        <h2 className="title-lg max-w-[26ch]">
          We create sustainable change by investing in the potential of individuals and communities across Ghana.
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {beliefs.map((b) => (
            <div key={b.title}>
              <h3 className="title-sm">{b.title}</h3>
              <p className="mt-2 max-w-sm text-lg text-muted">{b.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 lg:mt-28"><Stats items={stats} /></div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <div className="mb-12 lg:mb-16">
            <h2 className="title-lg">Our key initiatives</h2>
            <p className="lead mt-4 max-w-xl">Six interconnected programs working together to transform communities from the inside out.</p>
          </div>
          <ProgramPicker />
          <PageLink to="programs" className="btn btn-line mt-12 lg:hidden">See all programs</PageLink>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="title-lg">News &amp; stories</h2>
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {news.map((n) => (
            <article key={n.title} className="flex flex-col">
              <Photo name={n.photo} position={n.position} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[4/3] w-full rounded-2xl bg-mist object-cover" />
              <p className="mt-5 text-base text-muted">{n.date}</p>
              <h3 className="title-sm mt-1">{n.title}</h3>
              <p className="mt-2 mb-3 text-muted">{n.desc}</p>
              {'article' in n && (
                <a href={n.article.url} target="_blank" rel="noreferrer" className="text-link mt-auto self-start">
                  Read it on {n.article.outlet} <ArrowUpRightIcon size={18} />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap pb-20 lg:pb-32">
        <h2 className="title-lg">Voices of change</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col border-t-2 border-ink pt-6">
              <blockquote className="text-xl leading-[1.45] tracking-[-0.01em]">“{t.quote}”</blockquote>
              <figcaption className="mt-6 md:mt-auto md:pt-8">
                <span className="block font-semibold">{t.name}</span>
                <span className="text-muted">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="grid bg-pink text-white lg:grid-cols-2">
        <div className="relative aspect-square lg:aspect-auto lg:min-h-[44rem]">
          <Photo name="scholarship pc.png" alt="A graduate smiling in a cap and gown" sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 size-full object-cover object-top" />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-16 xl:px-24">
          <h2 className="title-lg">Scholarship opportunities</h2>
          <p className="mt-5 max-w-lg text-lg">
            We believe financial constraints should never hinder education. Our scholarship programs support talented students in pursuing their academic dreams.
          </p>
          <h3 className="mt-10 text-lg font-semibold">What you need</h3>
          <ul className="mt-2 max-w-lg text-lg">
            {requirements.map((r) => <li key={r} className="border-b border-white/40 py-3.5">{r}</li>)}
          </ul>
          {!scholarship.open && <p className="mt-8 max-w-lg text-lg">{scholarship.closedNote}</p>}
          <ScholarshipButton className="mt-6 self-start" />
        </div>
      </section>
    </>
  );
}
