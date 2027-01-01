import { useEffect, useRef, useState } from 'react';
import { CaretLeftIcon, CaretRightIcon, XIcon } from '@phosphor-icons/react';
import Photo from './Photo';
import { PageHeader } from './ui';

const photos = [
  { file: 'VNF 7.jpg', alt: 'Health volunteers speaking with community members', category: 'Community' },
  { file: 'VNF 8.jpg', alt: 'Volunteers walking together at an outreach', category: 'Outreach' },
  { file: 'fts 1.jpg', alt: 'Feed the Street, Cape Coast', category: 'Outreach' },
  { file: 'VNF 9.jpg', alt: 'Volunteers and community members at a program', category: 'Community' },
  { file: 'women.jpg', alt: 'Women empowerment program', category: 'Community' },
  { file: 'school 1.jpg', alt: 'School outreach', category: 'Education' },
  { file: 'Lambussie 1.jpg', alt: 'Lambussie outreach', category: 'Outreach' },
  { file: 'vnf 4.jpg', alt: 'VNF team with a community member', category: 'Community' },
  { file: 'vnf 5.jpeg', alt: 'Students gathered at an outreach', category: 'Outreach' },
  { file: 'WhatsApp-Image-at-AM-1-2.jpg', alt: 'Students seated at a VNF event', category: 'Community' },
  { file: 'scholarship pc.png', alt: 'Scholarship program', category: 'Scholarship' },
  { file: 'sch flyer 1.jpg', alt: 'Scholarship flyer 2025', category: 'Scholarship' },
  { file: 'sch flyer.jpg', alt: 'Scholarship flyer', category: 'Scholarship' },
  { file: 'about 4.jpg', alt: 'Program flyer', category: 'About' },
] as const;

const categories = ['All', ...new Set(photos.map((p) => p.category))];

export default function Gallery() {
  const [category, setCategory] = useState<string>('All');
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const shown = category === 'All' ? photos : photos.filter((p) => p.category === category);
  const current = index === null ? null : shown[index];
  const isOpen = index !== null;
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + shown.length) % shown.length));

  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const control = 'flex size-12 items-center justify-center rounded-full bg-white text-ink hover:bg-mist';

  return (
    <>
      <PageHeader title="Moments of impact">
        A visual journey through the communities we serve, the lives we've touched, and the change we're creating together.
      </PageHeader>

      <section className="wrap pb-20 lg:pb-32">
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={c === category}
              className={`min-h-11 rounded-full px-5 text-base font-medium transition-colors ${c === category ? 'bg-ink text-white' : 'bg-mist text-ink hover:bg-line'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div key={category} className="page-in columns-2 gap-3 sm:gap-5 lg:columns-3">
          {shown.map((p, i) => (
            <button key={p.file} onClick={() => setIndex(i)} aria-label={`View photo: ${p.alt}`} className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-mist sm:mb-5">
              <Photo name={p.file} sizes="(min-width: 1024px) 33vw, 50vw" className="h-auto w-full transition-opacity duration-200 hover:opacity-85" />
            </button>
          ))}
        </div>
      </section>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        className="lightbox m-auto max-h-none max-w-none bg-transparent p-0 text-white"
      >
        {current && (
          <div>
            <Photo key={current.file} name={current.file} alt={current.alt} loading="eager" sizes="92vw" className="h-auto max-h-[76dvh] w-auto max-w-[92vw] rounded-xl object-contain" />
            <div className="mt-4 flex items-center justify-between gap-4">
              <p aria-live="polite">{current.alt}</p>
              <div className="flex shrink-0 gap-2">
                <button className={control} onClick={() => step(-1)} aria-label="Previous photo"><CaretLeftIcon size={22} /></button>
                <button className={control} onClick={() => step(1)} aria-label="Next photo"><CaretRightIcon size={22} /></button>
                <button className={control} onClick={() => dialog.current?.close()} aria-label="Close"><XIcon size={22} /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
