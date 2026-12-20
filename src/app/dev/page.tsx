import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ProjectSection from '@/components/ProjectSection';
import CaseStudy from '@/components/CaseStudy';
import { project, devServices } from '@/lib/site';
import { getProjects } from '@/lib/github';
import { caseStudies } from '@/lib/caseStudies';
import { projectImage } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Dev',
  description: `${project.name}: ${project.summary} A case study by Okto Ramadhan.`,
};

export default async function DevPage() {
  // Refreshes on its own: the featured project plus any repo you tag with "portfolio" on GitHub.
  const projects = await getProjects();
  return (
    <>
      <PageHero title="Dev work" lede="Alongside the videos I write software. Every project I’ve built is here, each with a download, an install guide and how it gets built.">
        <Link className="btn" href="/contact">
          Hire me to build
        </Link>
        <a className="btn btn-ghost" href={`#${projects[0].slug}`}>
          See the projects
        </a>
      </PageHero>

      {projects.length > 1 && (
        <nav aria-label="Projects" className="px-gutter pb-[clamp(2rem,5vw,3.5rem)]">
          <ul className="flex flex-wrap gap-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <a className="btn btn-ghost" href={`#${p.slug}`}>
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {projects.map((p) => {
        const shot = projectImage(p.name) ?? p.image;
        const study = caseStudies[p.slug];
        return (
          <ProjectSection
            key={p.slug}
            p={p}
            shot={shot}
            stack={study?.tech.map((t) => t.name)}
            summary={
              p.featured
                ? `${project.summary} Version ${p.release?.version || project.version} runs on ${project.platforms}. Designed, built and released by me under the MIT license.`
                : undefined
            }>
            {study && <CaseStudy study={study} />}
          </ProjectSection>
        );
      })}

      <section className="panel mb-3 py-[clamp(4rem,9vw,8rem)]">
        <div className="grid gap-12 px-[clamp(1.25rem,4vw,3rem)] md:grid-cols-2">
          <div>
            <h2 className="mb-5 max-w-[10ch] text-big">Need a website?</h2>
            <p className="lede">I take on a small number of freelance web projects alongside my studies.</p>
            <Link className="btn mt-8" href="/contact">
              Tell me about your project
            </Link>
          </div>
          <ul className="self-end">
            {devServices.map((s) => (
              <li key={s.name} className="border-t border-[#333] py-5">
                <h3 className="mb-1.5 text-xl">{s.name}</h3>
                <p className="text-soft">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
