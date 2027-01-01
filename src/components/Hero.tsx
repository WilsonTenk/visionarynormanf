import { useState } from 'react';
import { PauseIcon, PlayIcon } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { BASE } from '../pages';
import { PageLink } from '../router';
import { DonateButton } from './ui';

const INTRO =
  "Through education, health initiatives, leadership development, and philanthropic efforts, we're building a brighter future for every community we serve.";

// Close crops of different people in two outreach photos (VNF 8 and VNF 9).
// Those photos are kept for the hero, so nothing here repeats further down the home page.
const people = ['waving', 'smiling', 'blue-cap', 'child', 'walking', 'bag', 'looking'];

const shuffle = <T,>(list: T[]): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/** Four people, starting with the ones not shown on the last visit. */
function pickPeople(): string[] {
  const key = 'vnf-hero';
  let last: string[] = [];
  try { last = JSON.parse(localStorage.getItem(key) ?? '[]'); } catch { /* storage is unavailable */ }
  const seen = (p: string) => last.includes(p);
  const order = [...shuffle(people.filter((p) => !seen(p))), ...shuffle(people.filter(seen))];
  // The girl in 'child' is also visible in 'blue-cap', so only the first of the two is used.
  const pair = ['child', 'blue-cap'];
  const skip = order.filter((p) => pair.includes(p))[1];
  const picked = shuffle(order.filter((p) => p !== skip).slice(0, 4));
  try { localStorage.setItem(key, JSON.stringify(picked)); } catch { /* storage is unavailable */ }
  return picked;
}

// Chosen once per page load, so the photos change on refresh but not while browsing.
const shown = pickPeople();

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
          aria-label="Foundation volunteers and community members"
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
                    <img src={`${BASE}photos/hero-${shown[i]}.webp`} alt="" className="size-full object-cover" />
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
