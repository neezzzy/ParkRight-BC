import { useMemo, useState } from 'react';
import { ArrowRight, MapPinned, ScanText } from 'lucide-react';
import { DisclaimerCard } from './components/DisclaimerCard';
import { InterpretationResults } from './components/InterpretationResults';
import { SampleSigns, type SampleSign } from './components/SampleSigns';
import { SignInput } from './components/SignInput';
import { interpretSign } from './utils/interpretSign';

const starterText = '3 hour parking Mon-Fri 8 AM - 6 PM except resident permit';

function CaseStudy() {
  const sections = [
    {
      title: 'Problem',
      text: 'Parking signs often compress legal rules into short fragments. Drivers need a fast way to understand likely restrictions before making a decision.',
    },
    {
      title: 'Solution',
      text: 'This MVP uses deterministic keyword and pattern matching to translate sample sign text into plain-English sections without APIs, OCR, or cloud services.',
    },
    {
      title: 'Impact',
      text: 'The interface demonstrates civic-tech thinking: reduce confusion, expose uncertainty, and help users notice permit, payment, time, and stopping rules.',
    },
    {
      title: 'Future improvements',
      text: 'A future version could add OCR, jurisdiction-specific datasets, confidence scoring, map context, multilingual support, and official bylaw links.',
    },
  ];

  return (
    <section className="mt-10 rounded-lg border border-road/10 bg-white p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-mint text-moss">
          <ScanText size={22} aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-moss">Case study</p>
          <h2 className="text-xl font-semibold text-ink">Rule-based civic UX MVP</h2>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {sections.map((section) => (
          <article className="rounded-lg bg-paper p-4" key={section.title}>
            <h3 className="font-semibold text-ink">{section.title}</h3>
            <p className="mt-2 text-sm leading-6 text-road/75">{section.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [input, setInput] = useState(starterText);
  const [submittedText, setSubmittedText] = useState(starterText);
  const result = useMemo(() => interpretSign(submittedText), [submittedText]);

  function handleSampleSelect(sample: SampleSign) {
    setInput(sample.text);
    setSubmittedText(sample.text);
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#eef3ec_0%,#f8faf7_48%,#eef3ec_100%)]">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="grid gap-8 pb-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-road/10 bg-white px-3 py-2 text-sm font-semibold text-road shadow-sm">
              <MapPinned size={17} aria-hidden="true" />
              BC Parking Sign Interpreter
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Understand parking sign wording in plain English.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-road/75">
              A frontend-only MVP that turns sample BC parking sign text into practical, structured guidance using deterministic rule-based parsing.
            </p>
          </div>
          <div className="rounded-lg border border-road/10 bg-white p-5 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-moss">MVP scope</p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-road/75">
              <p className="flex gap-2">
                <ArrowRight className="mt-1 shrink-0 text-moss" size={16} aria-hidden="true" />
                No backend, API keys, OCR, cloud services, or live enforcement data.
              </p>
              <p className="flex gap-2">
                <ArrowRight className="mt-1 shrink-0 text-moss" size={16} aria-hidden="true" />
                Built to show practical UX, civic problem solving, and transparent rules.
              </p>
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <SignInput value={input} onChange={setInput} onInterpret={() => setSubmittedText(input)} />
            <SampleSigns onSelect={handleSampleSelect} />
            <DisclaimerCard />
          </div>
          <InterpretationResults result={result} />
        </div>

        <CaseStudy />
      </section>
    </main>
  );
}
