import { programs, scholarship } from '../content';
import Photo from './Photo';
import { PageHeader, ScholarshipButton } from './ui';

export default function Programs() {
  return (
    <>
      <PageHeader title="Programs & initiatives">
        Our comprehensive approach addresses the root causes of poverty and inequality through six specialized, interconnected programs.
      </PageHeader>

      <div className="wrap pb-20 lg:pb-32">
        {programs.map((p, i) => (
          <article key={p.title} className="grid gap-x-12 gap-y-6 border-t border-line py-10 md:grid-cols-2 lg:grid-cols-12 lg:py-14">
            <Photo name={p.photo} position={p.position} sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw" loading={i ? 'lazy' : 'eager'} className="aspect-[3/2] w-full rounded-2xl bg-mist object-cover lg:col-span-5" />
            <div className="lg:col-span-7">
              <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.025em] sm:text-4xl">{p.title}</h2>
              <p className="mt-4 max-w-xl text-lg text-muted">{p.desc}</p>
              <ul className="mt-6 grid max-w-2xl gap-x-10 gap-y-2.5 text-lg lg:grid-cols-2">
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section className="bg-pink text-white">
        <div className="wrap flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-end lg:py-20">
          <div>
            <h2 className="title-lg">Scholarship opportunities</h2>
            <p className="mt-4 max-w-xl text-lg">Empowering students to pursue their academic dreams. {scholarship.open ? 'Applications are now open.' : scholarship.closedNote}</p>
          </div>
          <ScholarshipButton className="shrink-0" />
        </div>
      </section>
    </>
  );
}
