import { Info } from 'lucide-react';

export function DisclaimerCard() {
  return (
    <aside className="rounded-lg border border-curb/50 bg-curb/20 p-4 text-road">
      <div className="flex gap-3">
        <Info className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
        <p className="text-sm leading-6">
          This tool is for guidance only and is not legal advice.
        </p>
      </div>
    </aside>
  );
}
