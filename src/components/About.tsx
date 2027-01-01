import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { press } from '../content';
import { PageLink } from '../router';
import Photo from './Photo';
import { PageHeader, Stats } from './ui';

const timeline = [
  { year: '2020', title: 'Foundation established', desc: 'Abraham Norman Nortey founded VNF with a mission to empower youth through education.' },
  { year: '2021', title: 'First scholarship program', desc: 'Launched our first formal scholarship program, supporting 50 students.' },
  { year: '2022', title: 'Health initiatives expanded', desc: 'Introduced public health and menstrual hygiene programs reaching 5 new communities.' },
  { year: '2023–25', title: 'National scale', desc: 'Expanded to 15+ communities, impacting over 1,200 lives across Ghana. Won the Community Choice Award for Most Impactful NGO 2024.' },
];

const stats = [
  { value: '500+', label: 'Students supported' },
  { value: '15+', label: 'Communities reached' },
  { value: '1,200+', label: 'Lives impacted' },
  { value: '6', label: 'Active programs' },
];

const values = [
  { title: 'Compassion', desc: 'We approach every person and community with genuine care, empathy, and respect for their dignity.' },
  { title: 'Integrity', desc: 'We operate with transparency, accountability, and honest stewardship of every resource.' },
  { title: 'Excellence', desc: 'We pursue the highest standards in all our programs, continuously measuring and improving our impact.' },
  { title: 'Sustainability', desc: 'We design programs that create lasting change, empowering communities to lead their own growth.' },
  { title: 'Equity', desc: 'Every person deserves access to opportunity regardless of their background or circumstances.' },
  { title: 'Collaboration', desc: 'We work in partnership with others to multiply our collective impact.' },
];

const team = [
  { name: 'Abraham Norman Nortey', role: 'Founder & CEO', photo: 'Norman pc.jpg', position: '50% 0%' },
  { name: 'Dr. Abena Yeboah', role: 'Director', photo: 'Dr. Abena Yeboah.jpg', position: '48% 50%' },
  { name: 'Emmanuel Brobbery', role: 'Executive Secretary', photo: 'Emmanuel Brobbery pc.jpg', position: '50% 0%' },
  { name: 'Dr. Sussie Anku', role: 'Head of Reproductive Health', photo: 'Dr. Sussie Anku.jpg', position: '45% 50%' },
  { name: 'Lauren Baaba Annan', role: 'Tertiary Institutional Head', photo: 'Baaba pc.jpg', position: '50% 50%' },
  { name: 'Dr. Abigail Adu', role: 'Project Manager', photo: 'Dr. Abigail Adu.png', position: '55% 50%' },
] as const;

export default function About() {
  return (
    <>
      <PageHeader title="About the foundation">
        Born from a deep belief that every person deserves access to opportunity, health, and dignity, regardless of where they were born.
      </PageHeader>

      <div className="wrap">
        <Photo name="VNF 6.jpg" loading="eager" sizes="(min-width: 1320px) 1256px, 100vw" alt="Founder Abraham Norman Nortey shaking hands with a traditional leader" className="aspect-[4/3] w-full rounded-3xl object-cover object-[50%_35%] lg:aspect-[21/9]" />
      </div>

      <section className="wrap section grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="title-lg">From vision to impact</h2>
          <p className="mt-6 max-w-md text-lg text-muted">
            The Visionary Norman Foundation was founded with a singular purpose: to create meaningful, lasting change in communities that need it most. What began as a small initiative to support students has grown into a multi-program organization reaching thousands across Ghana.
          </p>
        </div>
        <ol className="lg:col-span-7">
          {timeline.map((t) => (
            <li key={t.year} className="grid gap-x-8 gap-y-1 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[9rem_1fr]">
              <span className="text-2xl font-semibold tracking-[-0.02em] text-pink">{t.year}</span>
              <div>
                <h3 className="title-sm">{t.title}</h3>
                <p className="mt-1.5 max-w-lg text-lg text-muted">{t.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="lg:col-span-12 lg:pt-10"><Stats items={stats} /></div>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2 className="title-lg">What guides us</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="title-sm">{v.title}</h3>
                <p className="mt-2 text-lg text-muted">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pt-20 lg:pt-32">
        <h2 className="title-lg">In the news</h2>
        <ul className="mt-10">
          {press.map((p) => (
            <li key={p.url} className="border-t border-line">
              <a href={p.url} target="_blank" rel="noreferrer" className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[11rem_1fr_auto]">
                <span><span className="block text-lg font-semibold">{p.outlet}</span><span className="text-muted">{p.date}</span></span>
                <span className="max-w-3xl text-2xl leading-snug font-semibold tracking-[-0.02em] underline-offset-4 group-hover:underline">{p.title}</span>
                <ArrowUpRightIcon size={26} className="max-sm:hidden" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section">
        <h2 className="title-lg">Our leadership</h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-3 lg:gap-y-14">
          {team.map((m) => (
            <li key={m.name}>
              <Photo name={m.photo} alt={m.name} position={m.position} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-square w-full rounded-2xl bg-mist object-cover" />
              <h3 className="title-sm mt-4">{m.name}</h3>
              <p className="text-muted">{m.role}</p>
            </li>
          ))}
        </ul>
        <PageLink to="involved" className="btn btn-pink mt-14">Support our work</PageLink>
      </section>
    </>
  );
}
