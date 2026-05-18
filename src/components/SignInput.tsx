import { ClipboardList, Sparkles } from 'lucide-react';

type SignInputProps = {
  value: string;
  onChange: (value: string) => void;
  onInterpret: () => void;
};

export function SignInput({ value, onChange, onInterpret }: SignInputProps) {
  return (
    <section className="rounded-lg border border-road/10 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-mint text-moss">
          <ClipboardList size={22} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-ink">Paste sign wording</h2>
          <p className="text-sm text-road/70">Use sample wording or type a sign exactly as you see it.</p>
        </div>
      </div>

      <textarea
        className="min-h-44 w-full resize-y rounded-md border border-road/15 bg-paper p-4 text-base leading-7 text-ink placeholder:text-road/45"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Example: 3 hour parking Mon-Fri 8 AM - 6 PM except resident permit"
      />

      <button
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 font-semibold text-white transition hover:bg-road sm:w-auto"
        type="button"
        onClick={onInterpret}
      >
        <Sparkles size={18} aria-hidden="true" />
        Interpret Sign
      </button>
    </section>
  );
}
