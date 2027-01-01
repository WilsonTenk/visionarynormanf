import type { ReactNode } from 'react';
import { ArrowUpRightIcon, WhatsappLogoIcon } from '@phosphor-icons/react';
import { askAboutScholarship, PAYSTACK_URL, scholarship } from '../content';

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="wrap grid gap-6 pt-14 pb-12 lg:grid-cols-12 lg:items-end lg:pt-24 lg:pb-16">
      <h1 className="title-xl lg:col-span-7">{title}</h1>
      <p className="lead lg:col-span-5">{children}</p>
    </header>
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end gap-2 border-t-2 border-ink pt-4">
          <dt className="text-base text-muted">{s.label}</dt>
          <dd className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Opens the Paystack payment page. */
export function DonateButton({ className = 'btn-pink', label = 'Donate' }: { className?: string; label?: string }) {
  return <a href={PAYSTACK_URL} target="_blank" rel="noreferrer" className={`btn ${className}`}>{label}</a>;
}

export function ScholarshipButton({ className = '' }: { className?: string }) {
  return scholarship.open ? (
    <a href={scholarship.url} target="_blank" rel="noreferrer" className={`btn btn-white ${className}`}>
      Apply now <ArrowUpRightIcon size={18} />
    </a>
  ) : (
    <button onClick={askAboutScholarship} className={`btn btn-white ${className}`}>
      <WhatsappLogoIcon size={20} /> Tell me when it opens
    </button>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  maxLength?: number;
}

export function Field({ label, name, type = 'text', maxLength = 120, ...rest }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-base font-medium">
        {label}
        {!rest.required && <span className="font-normal text-muted"> (optional)</span>}
      </span>
      <input className="field" name={name} type={type} maxLength={maxLength} {...rest} />
    </label>
  );
}
