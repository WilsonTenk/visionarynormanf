import type { FormEvent } from 'react';
import { CaretDownIcon, WhatsappLogoIcon } from '@phosphor-icons/react';
import { EMAIL, FACEBOOK_URL, openWhatsApp } from '../content';
import { Field, PageHeader } from './ui';

const methods = [
  { title: 'Phone', detail: '+233 (0) 24 615 4709', href: 'tel:+233246154709', note: 'Mon – Fri, 9am – 5pm GMT' },
  { title: 'WhatsApp', detail: '+233 53 044 1589', href: 'https://wa.me/233530441589', note: 'Quick responses during business hours' },
  { title: 'Email', detail: EMAIL, href: `mailto:${EMAIL}`, note: 'We respond within 24–48 hours' },
  { title: 'Facebook', detail: 'Visionary Norman Foundation', href: FACEBOOK_URL, note: 'Serving communities across Ghana, West Africa' },
];

const topics = ['General Inquiry', 'Scholarship Information', 'Volunteer Opportunities', 'Partnership Proposal', 'Donation'];

export default function Contact() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    openWhatsApp('233246154709', [
      'Hello Visionary Norman Foundation Team,', '',
      `My name is ${get('fname')} ${get('lname')}.`,
      `Subject: ${get('subject')}`, '',
      `Email: ${get('email')}`, '',
      'Message:', get('msg'), '',
      'Thank you!',
    ]);
  };

  return (
    <>
      <PageHeader title="Get in touch">
        Whether you want to volunteer, partner, ask a question, or simply learn more, we'd love to hear from you.
      </PageHeader>

      <section className="wrap grid gap-16 pb-20 lg:grid-cols-12 lg:pb-32">
        <dl className="lg:col-span-5">
          {methods.map((m) => (
            <div key={m.title} className="border-t border-line py-6">
              <dt className="text-muted">{m.title}</dt>
              <dd>
                <a
                  href={m.href}
                  {...(m.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
                  className="inline-block py-1 text-xl font-semibold tracking-[-0.012em] [overflow-wrap:anywhere] underline-offset-4 hover:underline"
                >
                  {m.detail}
                </a>
                <span className="block text-muted">{m.note}</span>
              </dd>
            </div>
          ))}
        </dl>

        <form onSubmit={send} className="rounded-3xl bg-mist p-6 sm:p-10 lg:col-span-7">
          <h2 className="text-3xl font-semibold tracking-[-0.025em]">Send us a message</h2>
          <p className="mt-2 mb-8 text-lg text-muted">This opens WhatsApp with your message ready to send.</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="First name" name="fname" autoComplete="given-name" required />
            <Field label="Last name" name="lname" autoComplete="family-name" required />
            <div className="sm:col-span-2"><Field label="Email address" name="email" type="email" autoComplete="email" required /></div>
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-base font-medium">Topic</span>
              <span className="relative block">
                <select name="subject" className="field appearance-none pr-12">
                  {topics.map((t) => <option key={t}>{t}</option>)}
                </select>
                <CaretDownIcon size={18} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
              </span>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-base font-medium">Message</span>
              <textarea name="msg" required maxLength={1500} rows={5} className="field resize-y" />
            </label>
          </div>
          <button className="btn btn-pink mt-7 min-h-14 w-full text-lg">
            <WhatsappLogoIcon size={22} /> Continue in WhatsApp
          </button>
        </form>
      </section>
    </>
  );
}
