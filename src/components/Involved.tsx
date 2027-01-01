import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, WhatsappLogoIcon } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { openWhatsApp, PAYSTACK_URL } from '../content';
import Photo from './Photo';
import { Field, PageHeader } from './ui';

const WHATSAPP = '233530441589';
const ACCOUNT = '1050463092413';

const tabs = [
  { id: 'donate', label: 'Donate' },
  { id: 'volunteer', label: 'Volunteer' },
  { id: 'partner', label: 'Partner' },
] as const;
type Tab = (typeof tabs)[number]['id'];

const invites = {
  volunteer: {
    title: 'Volunteer with us',
    desc: "We're always looking for passionate individuals to join our field teams and help us reach more communities.",
    message: 'I would like to volunteer for your programs.',
    photo: 'VNF 9.jpg',
    alt: 'Foundation volunteers with families at an outreach',
  },
  partner: {
    title: 'Partner with us',
    desc: 'Collaborate with us to scale our programs and create a lasting social impact across Ghana.',
    message: 'I am interested in exploring a partnership with your foundation.',
    photo: 'VNF 6.jpg',
    alt: 'The founder shaking hands with a traditional leader',
  },
} as const;

function Donate() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const confirm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    openWhatsApp(WHATSAPP, [
      'Hello Visionary Norman Foundation Team,', '',
      `My name is ${get('fname')} ${get('lname')} and I would like to confirm a donation.`, '',
      `Email: ${get('email')}`,
      `Phone: ${get('phone')}`, '',
      'Thank you!',
    ]);
  };

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col items-start rounded-3xl bg-navy p-7 text-white sm:p-10">
          <h2 className="text-3xl font-semibold tracking-[-0.025em]">Pay online</h2>
          <p className="mt-3 mb-10 max-w-md text-lg text-white/90">Donate securely via card, mobile money, or bank transfer through Paystack.</p>
          <a href={PAYSTACK_URL} target="_blank" rel="noreferrer" className="btn btn-white mt-auto min-h-14 text-lg">
            Donate with Paystack <ArrowUpRightIcon size={20} />
          </a>
        </div>
        <div className="rounded-3xl bg-mist p-7 sm:p-10">
          <h2 className="text-3xl font-semibold tracking-[-0.025em]">Bank transfer</h2>
          <dl className="mt-6 text-lg">
            <div className="flex flex-wrap justify-between gap-x-6 border-b border-line py-3"><dt className="text-muted">Bank</dt><dd className="font-semibold">Fidelity Bank (Ghana)</dd></div>
            <div className="flex flex-wrap justify-between gap-x-6 border-b border-line py-3"><dt className="text-muted">Account name</dt><dd className="font-semibold">VN FOUNDATION</dd></div>
            <div className="flex flex-wrap justify-between gap-x-6 py-3"><dt className="text-muted">Account number</dt><dd className="font-semibold tabular-nums">{ACCOUNT}</dd></div>
          </dl>
          <button onClick={() => navigator.clipboard.writeText(ACCOUNT).then(() => setCopied(true), () => {})} className="btn btn-line mt-4 min-w-52">
            {copied ? <CheckIcon size={20} /> : <CopyIcon size={20} />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy account number'}</span>
          </button>
        </div>
      </div>

      <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="title-lg">Already donated?</h2>
          <p className="lead mt-4 max-w-sm">Please let us know so we can acknowledge your gift.</p>
        </div>
        <form onSubmit={confirm} className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          <Field label="First name" name="fname" autoComplete="given-name" required />
          <Field label="Last name" name="lname" autoComplete="family-name" required />
          <Field label="Email address" name="email" type="email" autoComplete="email" required />
          <Field label="Phone number" name="phone" type="tel" autoComplete="tel" />
          <button className="btn btn-pink mt-2 min-h-14 text-lg sm:col-span-2">
            <WhatsappLogoIcon size={22} /> Confirm in WhatsApp
          </button>
        </form>
      </div>
    </>
  );
}

export default function Involved() {
  const [tab, setTab] = useState<Tab>('donate');
  const invite = tab === 'donate' ? null : invites[tab];

  return (
    <>
      <PageHeader title="Get involved">
        There are many ways to support our mission: donate, volunteer your time, or partner with us to multiply your impact.
      </PageHeader>

      <section className="wrap pb-20 lg:pb-32">
        <div role="group" aria-label="Ways to help" className="mb-10 flex rounded-full bg-mist p-1.5 sm:inline-flex">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-pressed={t.id === tab}
              className={`relative min-h-12 flex-1 rounded-full px-4 text-base font-semibold transition-colors sm:px-8 ${t.id === tab ? 'text-white' : 'text-muted hover:text-ink'}`}
            >
              {t.id === tab && (
                <motion.span layoutId="involved-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', bounce: 0, duration: 0.35 }} />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        <div key={tab} className="page-in">
          {invite ? (
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Photo name={invite.photo} alt={invite.alt} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-3xl bg-mist object-cover" />
              <div>
                <h2 className="title-lg">{invite.title}</h2>
                <p className="lead mt-5 max-w-md">{invite.desc}</p>
                <button
                  onClick={() => openWhatsApp(WHATSAPP, ['Hello Visionary Norman Foundation Team,', '', invite.message, '', 'Thank you!'])}
                  className="btn btn-pink mt-8 min-h-14 text-lg"
                >
                  <WhatsappLogoIcon size={22} /> Start a conversation
                </button>
              </div>
            </div>
          ) : <Donate />}
        </div>
      </section>
    </>
  );
}
