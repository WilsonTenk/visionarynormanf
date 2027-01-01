import { useState } from 'react';
import { PauseIcon, PlayIcon } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { PageLink } from '../router';
import Photo, { type PhotoName } from './Photo';
import { DonateButton } from './ui';

const INTRO =
  "Through education, health initiatives, leadership development, and philanthropic efforts, we're building a brighter future for every community we serve.";

interface HeroPhoto {
  photo: PhotoName;
  position: string;
}

// These photos are kept for the hero, so nothing here repeats further down the home page.
const community: HeroPhoto[] = [
  { photo: 'VNF 8.jpg', position: '58% 50%' },
  { photo: 'VNF 9.jpg', position: '24% 50%' },
];
const team: HeroPhoto[] = [
  { photo: 'Norman pc.jpg', position: '46% 50%' },
  { photo: 'Dr. Abena Yeboah.jpg', position: '53% 50%' },
  { photo: 'Emmanuel Brobbery pc.jpg', position: '54% 50%' },
  { photo: 'Baaba pc.jpg', position: '50% 50%' },
  { photo: 'Sussie pc.jpg', position: '50% 50%' },
  { photo: 'Dr. Abigail Adu.png', position: '43% 50%' },
];

const shuffle = <T,>(list: T[]): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/** One community photo and three people, favouring the ones not shown on the last visit. */
function pickPhotos(): HeroPhoto[] {
  const key = 'vnf-hero';
  let last: string[] = [];
  try { last = JSON.parse(localStorage.getItem(key) ?? '[]'); } catch { /* storage is unavailable */ }
  const seen = (p: HeroPhoto) => last.includes(p.photo);
  const fresh = shuffle(team.filter((p) => !seen(p)));
  const people = [...fresh.slice(0, 2), ...shuffle([...fresh.slice(2), ...team.filter(seen)])].slice(0, 3);
  const place = shuffle(community.filter((p) => !seen(p)))[0] ?? community[0];
  const picked = shuffle([place, ...people]);
  try { localStorage.setItem(key, JSON.stringify(picked.map((p) => p.photo))); } catch { /* storage is unavailable */ }
  return picked;
}

// Chosen once per page load, so the photos change on refresh but not while browsing.
const photos = pickPhotos();

/* The figures from the logo: a round head that bounces on a rounded body. */
const figures = [
  { head: 'bg-pink', height: 'h-[66%]', period: 2.9 },
  { head: 'bg-leaf', height: 'h-[80%]', period: 3.4 },
  { head: 'bg-sky', height: 'h-[72%]', period: 3.1 },
  { head: 'bg-white', height: 'h-[60%]', period: 2.7 },
];
const FALL = 0.55;

export default function Hero() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="overflow-hidden bg-navy text-white">
      <div className="wrap grid gap-10 pt-12 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-2 lg:gap-16 lg:pt-0">
        <div className="self-center lg:py-20">
          <h1 className="title-xl">Empowering youth &amp; communities</h1>
          <p className="mt-6 max-w-lg text-lg text-white/90 sm:text-xl">{INTRO}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <DonateButton className="btn-white px-9" />
            <PageLink to="about" className="btn btn-line-light">Our story</PageLink>
            <button
              onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play animation' : 'Pause animation'}
              className="flex size-11 items-center justify-center rounded-full text-white/70 hover:text-white motion-reduce:hidden"
            >
              {paused ? <PlayIcon size={18} weight="fill" /> : <PauseIcon size={18} weight="fill" />}
            </button>
          </div>
        </div>

        <div
          className={`flex h-[24rem] items-end gap-2.5 sm:h-[32rem] sm:gap-4 lg:h-auto ${paused ? 'figures-paused' : ''}`}
          role="img"
          aria-label="Foundation leaders, volunteers and community members"
        >
          {figures.map((f, i) => {
            const land = 0.55 + i * 0.16 + FALL;
            // The head and body share a period and start, so the body dips exactly when it is hit.
            const beat = { animationDuration: `${f.period}s`, animationDelay: `${land}s` };
            return (
              <div key={f.head} className={`flex min-w-0 flex-1 flex-col items-center ${f.height}`}>
                <motion.div
                  className="relative z-10 w-[62%] shrink-0"
                  initial={{ y: '-45rem' }}
                  animate={{ y: 0 }}
                  transition={{ duration: FALL, delay: land - FALL, ease: [0.33, 0, 0.67, 0.33] }}
                >
                  <div className={`figure-head aspect-square rounded-full ${f.head}`} style={beat} />
                </motion.div>
                <motion.div
                  className="-mb-3 min-h-0 w-full flex-1"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ type: 'spring', bounce: 0.12, duration: 0.9, delay: i * 0.1 }}
                >
                  <div className="figure-body h-full overflow-hidden rounded-t-full bg-[#1c55ad]" style={beat}>
                    <Photo
                      name={photos[i].photo}
                      position={photos[i].position}
                      loading="eager"
                      sizes="(min-width: 1024px) 800px, 450px"
                      className="h-[114%] w-full max-w-none object-cover"
                    />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
