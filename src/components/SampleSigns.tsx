import { Clock3, CreditCard, Hand, Home } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type SampleSign = {
  label: string;
  text: string;
};

const samples: Array<SampleSign & { icon: LucideIcon }> = [
  {
    label: '3-hour parking',
    text: '3 hour parking Mon-Fri 8 AM - 6 PM except resident permit',
    icon: Clock3,
  },
  {
    label: 'No stopping',
    text: 'No stopping Mon-Fri 7 AM - 9 AM and 3 PM - 6 PM',
    icon: Hand,
  },
  {
    label: 'Residential permit only',
    text: 'Resident permit parking only Zone B except by permit',
    icon: Home,
  },
  {
    label: 'Paid parking',
    text: 'Pay parking Sat Sun 9 AM - 8 PM 2 hour maximum',
    icon: CreditCard,
  },
];

type SampleSignsProps = {
  onSelect: (sample: SampleSign) => void;
};

export function SampleSigns({ onSelect }: SampleSignsProps) {
  return (
    <section className="rounded-lg border border-road/10 bg-white p-5 shadow-soft">
      <h2 className="text-lg font-semibold text-ink">Demo samples</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {samples.map((sample) => {
          const Icon = sample.icon;

          return (
            <button
              className="flex min-h-24 items-start gap-3 rounded-md border border-road/10 bg-paper p-4 text-left transition hover:border-moss/40 hover:bg-mint/40"
              key={sample.label}
              type="button"
              onClick={() => onSelect(sample)}
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-moss">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{sample.label}</span>
                <span className="mt-1 block text-sm leading-5 text-road/70">{sample.text}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
