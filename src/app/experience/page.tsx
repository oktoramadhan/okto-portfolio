import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { experience, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Experience',
  description: `Teaching assistant for Programming Concepts at Universitas Sebelas Maret, supporting 73 students. Experience of ${site.name}.`,
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero title="Experience" lede="Besides making videos and software, I teach. Here’s where I’ve worked and what I do there.">
        <Link className="btn" href="/contact">
          Get in touch
        </Link>
        <a className="btn btn-ghost" href="#certificate">
          See the certificate
        </a>
      </PageHero>

      {experience.map((e) => (
        <article key={e.role} className="px-gutter pb-[clamp(4rem,9vw,8rem)]">
          <header className="rounded-card bg-dark p-2.5 text-white">
            <div className="px-[clamp(1.25rem,4vw,3rem)] py-[clamp(2.5rem,7vw,5rem)]">
              <p className="mono mb-4 text-signal">{e.period}</p>
              <h2 className="max-w-[18ch] text-[clamp(2rem,5.5vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">{e.role}</h2>
            </div>
            <dl className="grid gap-x-8 gap-y-6 rounded-[10px] bg-dark-2 p-6 md:grid-cols-[1.4fr_0.6fr_0.6fr]">
              <div>
                <dt className="mono mb-2.5 text-dim">Where</dt>
                <dd className="leading-relaxed">
                  {e.org}
                  <br />
                  <span className="text-soft">{e.place}</span>
                </dd>
              </div>
              {e.stats.map((st) => (
                <div key={st.label}>
                  <dt className="mono mb-2.5 text-dim">{st.label}</dt>
                  <dd className="text-big font-extrabold leading-none tracking-[-0.04em]">{st.value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="grid gap-12 border-b border-line py-[clamp(2.5rem,6vw,4.5rem)] md:grid-cols-2">
            <div>
              <h3 className="mb-6 text-mid">The role</h3>
              <p className="max-w-[40ch] text-lg leading-relaxed">{e.summary}</p>
              <ul className="mt-8 flex flex-wrap gap-1.5">
                {e.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-6 text-mid">What I do</h3>
              <ul>
                {e.points.map((pt) => (
                  <li key={pt} className="relative border-b border-line py-3 pl-7 transition-colors duration-300 hover:border-signal hover:text-signal before:absolute before:left-0 before:top-[1.15rem] before:size-3 before:rounded-full before:bg-signal">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="certificate" className="scroll-mt-28 grid gap-6 pt-[clamp(2.5rem,6vw,4.5rem)] lg:grid-cols-[1.7fr_1fr]">
            <figure className="overflow-hidden rounded-card bg-dark p-2.5">
              <a href={e.certificate.image} target="_blank" rel="noopener" aria-label="Open the certificate image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={e.certificate.image}
                  alt={`Certificate naming ${site.name} as teaching assistant for Konsep Pemrograman, odd semester 2026/2027`}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-[10px] bg-white"
                />
              </a>
              <figcaption className="mono px-2.5 pb-1.5 pt-3 text-dim">{e.certificate.title}</figcaption>
            </figure>
            <div className="flex flex-col justify-end">
              <h3 className="mb-3 text-mid">The certificate</h3>
              <p className="mb-6 text-muted">{e.certificate.text}</p>
              <div className="flex flex-wrap gap-3">
                <a className="btn" href={e.certificate.pdf} target="_blank" rel="noopener">
                  Open the PDF
                </a>
              </div>
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
