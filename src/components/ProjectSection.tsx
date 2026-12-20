import type { ReactNode } from 'react';
import AppMock from './AppMock';
import FitText from './FitText';
import Rise from './Rise';
import type { ProjectEntry } from '@/lib/github';

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// One project on the Dev page. Every project uses the same layout: header, screenshot and downloads, install guide, build workflow.
export default function ProjectSection({ p, shot, stack, summary, children }: { p: ProjectEntry; shot: string | null; stack?: string[]; summary?: ReactNode; children?: ReactNode }) {
  const chips = stack ?? [p.language, ...p.topics];
  const downloads = p.release?.downloads ?? [];
  return (
    <article id={p.slug} className="scroll-mt-28 px-gutter pb-[clamp(4rem,9vw,8rem)]">
      {/* Dark header */}
      <header className="rounded-card bg-dark p-2.5 text-white">
        <h2 className="px-[8%] py-[clamp(3rem,9vw,7rem)] text-center uppercase tracking-[-0.045em]">
          <FitText>
            <Rise text={p.name} />
          </FitText>
        </h2>
        <dl className="grid gap-x-8 gap-y-6 rounded-[10px] bg-dark-2 p-6 md:grid-cols-[0.6fr_1.2fr_1.4fr]">
          <div>
            <dt className="mono mb-2.5 text-dim">Year</dt>
            <dd className="text-big font-extrabold leading-none tracking-[-0.04em]">{p.year}</dd>
          </div>
          <div>
            <dt className="mono mb-2.5 text-dim">Stack</dt>
            <dd className="flex flex-wrap gap-1.5">
              {chips.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="mono mb-2.5 text-dim">Summary</dt>
            <dd className="leading-relaxed">{summary ?? (p.description || 'A project I built.')}</dd>
          </div>
        </dl>
      </header>

      {/* Screenshot and downloads */}
      <div className="grid gap-6 border-b border-line py-[clamp(2.5rem,6vw,4.5rem)] lg:grid-cols-[1.7fr_1fr]">
        <figure className="overflow-hidden rounded-card bg-dark p-2.5">
          {shot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shot} alt={`${p.name} screenshot`} loading="lazy" decoding="async" className="w-full rounded-[10px] bg-[#2a2a2a] object-contain" />
          ) : (
            <div className="grid place-items-center rounded-[10px] bg-gradient-to-br from-[#2d2d2d] to-[#121212] py-12">
              {p.featured ? (
                <AppMock className="w-[min(26rem,78%)]" />
              ) : (
                <span className="text-[clamp(4rem,10vw,8rem)] font-extrabold tracking-[-0.05em] text-[#444]">{p.name.charAt(0).toUpperCase()}</span>
              )}
            </div>
          )}
          <figcaption className="mono px-2.5 pb-1.5 pt-3 text-dim">{p.name}</figcaption>
        </figure>
        <div className="flex flex-col justify-end">
          <h3 className="mb-3 text-mid">{downloads.length ? 'Try it yourself' : 'Get the code'}</h3>
          <p className="mb-6 text-muted">
            {downloads.length
              ? `Version ${p.release?.version} is free. Pick the installer for your computer, or see every release on GitHub.`
              : 'No installer yet. The full source is on GitHub.'}
          </p>
          <div className="flex flex-col items-start gap-3">
            {downloads.map((d) => (
              <a key={d.file} className="btn" href={d.url} download>
                <DownloadIcon />
                {d.label}
                <span className="mono opacity-60">{d.size}</span>
              </a>
            ))}
            <a className={downloads.length ? 'btn btn-ghost' : 'btn'} href={downloads.length ? p.release?.page : p.url} target="_blank" rel="noopener">
              {downloads.length ? 'All releases' : 'View on GitHub'}
            </a>
          </div>
          {p.manual && (
            <details className="group/man mt-6 border-t border-line pt-4">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                How to install
                <span aria-hidden="true" className="text-xl leading-none transition-transform duration-300 group-open/man:rotate-45">+</span>
              </summary>
              <div className="mt-4 grid gap-4 text-[0.95rem]">
                {p.manual.map((g, i) => (
                  <div key={i}>
                    {g.title && <h4 className="mono mb-2 text-muted">{g.title}</h4>}
                    {g.steps.length > 0 && (
                      <ol className="grid list-decimal gap-1.5 pl-5 marker:text-muted">
                        {g.steps.map((st, n) => (
                          <li key={n}>{st}</li>
                        ))}
                      </ol>
                    )}
                    {g.notes.slice(0, 1).map((n, k) => (
                      <p key={k} className="mt-2 text-muted">
                        {n}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      </div>

      {children}

      <div className="pt-8">
        <a className="btn btn-ghost" href={p.url} target="_blank" rel="noopener">
          View the code on GitHub
        </a>
      </div>
    </article>
  );
}
