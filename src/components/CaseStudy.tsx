import WordsReveal from './WordsReveal';
import SystemFlow from './SystemFlow';
import type { CaseStudy as Study } from '@/lib/caseStudies';

const rule = 'border-b border-line py-[clamp(2.5rem,6vw,4.5rem)]';

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-5 text-muted ${className}`}>
      <path d="M12 4v16M6 14l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The written case study: context, problem, challenges and solutions, logic flow, architecture, tech stack, takeaways.
export default function CaseStudy({ study: c }: { study: Study }) {
  return (
    <>
      <div className={`grid gap-10 ${rule} md:grid-cols-2`}>
        <div>
          <h3 className="mb-6 text-mid">Context</h3>
          <p className="max-w-[40ch] text-lg leading-relaxed">{c.context}</p>
        </div>
        <div>
          <h3 className="mb-6 text-mid">The problem</h3>
          <WordsReveal text={c.problem} className="max-w-[32ch] text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-tight" />
        </div>
      </div>

      <div className={rule}>
        <h3 className="mb-8 text-mid">Challenges and solutions</h3>
        <ul className="grid gap-3">
          {c.challenges.map((x, i) => (
            <li key={x.challenge} className="grid overflow-hidden rounded-card bg-tile md:grid-cols-2">
              <div className="p-6">
                <span className="mono mb-3 block text-muted">Challenge {String(i + 1).padStart(2, '0')}</span>
                <p className="text-xl font-extrabold leading-snug tracking-[-0.02em]">{x.challenge}</p>
              </div>
              <div className="bg-dark p-6 text-white">
                <span className="mono mb-3 block text-signal">Solution</span>
                <p className="text-soft">{x.solution}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={rule}>
        <h3 className="mb-2 text-mid">System flow</h3>
        <p className="mb-8 max-w-[56ch] text-muted">
          One full trip through the app, {c.flow.title.toLowerCase()}: who talks to whom, what gets saved, and which events fire along the way.
        </p>
        <SystemFlow
          lanes={c.flow.lanes}
          nodes={c.flow.nodes}
          edges={c.flow.edges}
          alt={`System flow of ${c.flow.title.toLowerCase()}: ${c.flow.nodes.map((n) => n.title).join(', then ')}.`}
        />
        <div className="mt-6 grid gap-3 text-[0.95rem] text-muted md:grid-cols-2">
          {c.flow.notes.map((n) => (
            <p key={n} className="rounded-xl border border-line p-4">
              {n}
            </p>
          ))}
        </div>
      </div>

      <div className={rule}>
        <h3 className="mb-8 text-mid">Architecture and tech stack</h3>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <ol className="grid gap-1.5">
              {c.layers.map((l, i) => (
                <li key={l.name} className="relative">
                  <div className={`grid gap-1 rounded-xl p-4 md:grid-cols-[7rem_1fr] md:items-center md:gap-4 ${i === 0 ? 'bg-signal text-ink' : 'bg-dark text-white'}`}>
                    <strong className="text-lg tracking-[-0.02em]">{l.name}</strong>
                    <div>
                      <p className={i === 0 ? 'text-ink' : 'text-soft'}>{l.text}</p>
                      <span className={`mono mt-1.5 block normal-case ${i === 0 ? 'text-ink/70' : 'text-dim'}`}>{l.code}</span>
                    </div>
                  </div>
                  {i < c.layers.length - 1 && <Arrow className="mx-auto my-0.5" />}
                </li>
              ))}
            </ol>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {c.sideNotes.map((n) => (
                <li key={n.name} className="rounded-xl border border-line p-4">
                  <strong className="mb-1.5 block">{n.name}</strong>
                  <p className="text-[0.9rem] text-muted">{n.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid content-start gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {c.tech.map((t) => (
              <li key={t.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3 transition-colors duration-300 hover:border-signal">
                <strong className="text-lg tracking-[-0.02em]">{t.name}</strong>
                <span className="mono text-muted">{t.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`grid gap-12 ${rule} md:grid-cols-2`}>
        <div>
          <h3 className="mb-6 text-mid">What it does</h3>
          <ul>
            {c.features.map((f) => (
              <li key={f} className="relative border-b border-line py-3 pl-7 transition-colors duration-300 hover:border-signal hover:text-signal before:absolute before:left-0 before:top-[1.15rem] before:size-3 before:rounded-full before:bg-signal">
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-6 text-mid">Key takeaways</h3>
          <ol className="grid gap-5">
            {c.takeaways.map((t, i) => (
              <li key={t.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                <span className="mono pt-1 text-signal">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <strong className="block text-lg tracking-[-0.02em]">{t.title}</strong>
                  <p className="text-muted">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
