import { AlertTriangle, CalendarClock, Car, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Interpretation, ParkingStatus } from '../utils/interpretSign';

type InterpretationResultsProps = {
  result: Interpretation;
};

const statusStyles: Record<ParkingStatus, string> = {
  allowed: 'bg-mint text-moss',
  'not-allowed': 'bg-red-50 text-red-700',
  conditional: 'bg-curb/25 text-road',
  unclear: 'bg-stone-100 text-road',
};

function ResultSection({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-road/10 bg-white p-5">
      <div className="mb-3 flex items-center gap-2 text-road">
        <Icon size={18} aria-hidden="true" />
        <h3 className="font-semibold text-ink">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-6 text-road/80">
      {items.map((item) => (
        <li className="flex gap-2" key={item}>
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function InterpretationResults({ result }: InterpretationResultsProps) {
  return (
    <section className="space-y-4">
      <div className="rounded-lg border border-road/10 bg-ink p-5 text-white shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-curb">Interpretation</p>
            <h2 className="mt-2 text-2xl font-semibold">Plain-English Summary</h2>
          </div>
          <span className={`inline-flex rounded-md px-3 py-1 text-sm font-semibold ${statusStyles[result.status]}`}>
            {result.status.replace('-', ' ')}
          </span>
        </div>
        <p className="mt-4 leading-7 text-white/82">{result.summary}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ResultSection icon={Car} title="Can I Park Here?">
          <p className="text-base font-semibold leading-7 text-ink">{result.canIPark}</p>
        </ResultSection>

        <ResultSection icon={CalendarClock} title="Time Restrictions">
          <BulletList items={result.timeRestrictions} />
        </ResultSection>

        <ResultSection icon={CheckCircle2} title="Permit / Zone Rules">
          <BulletList items={result.permitRules} />
        </ResultSection>

        <ResultSection icon={ShieldAlert} title="Warnings / Unclear Details">
          <BulletList items={result.warnings} />
        </ResultSection>
      </div>

      {result.detectedRules.length > 0 && (
        <div className="flex flex-wrap gap-2 rounded-lg border border-road/10 bg-white p-4">
          <AlertTriangle size={18} className="mt-1 text-moss" aria-hidden="true" />
          <div className="flex flex-1 flex-wrap gap-2">
            {result.detectedRules.map((rule) => (
              <span className="rounded-md bg-paper px-3 py-1 text-sm font-medium text-road" key={rule}>
                {rule}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
