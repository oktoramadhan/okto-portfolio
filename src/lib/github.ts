import { cacheLife } from 'next/cache';
import { site, project } from './site';

export type Repo = {
  name: string;
  description: string;
  url: string;
  language: string;
  topics: string[];
  year: string;
  image: string | null;
};

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  full_name: string;
  default_branch: string;
};

function headers(): HeadersInit {
  const h: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' };
  // Optional: a token raises GitHub's request limit (set GITHUB_TOKEN on your host). The site works without it.
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

// No image in the README: look for a screenshot-like file in the repo (skips icons and logos).
async function treeImage(fullName: string, branch: string): Promise<string | null> {
  const res = await fetch(`https://api.github.com/repos/${fullName}/git/trees/${branch}?recursive=1`, {
    headers: headers(),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const tree = ((await res.json()) as { tree?: { path: string; type: string }[] }).tree ?? [];
  const imgs = tree.filter((f) => f.type === 'blob' && /\.(png|jpe?g|webp|gif)$/i.test(f.path) && !/icon|logo|favicon|avatar|node_modules/i.test(f.path));
  const best = imgs.find((f) => /screenshot|preview|demo|cover|banner|hero/i.test(f.path));
  return best ? `https://raw.githubusercontent.com/${fullName}/${branch}/${best.path}` : null;
}

// First screenshot in a repository's README, as a full URL (relative paths point at the repo's raw files).
async function readmeImage(fullName: string, branch: string): Promise<string | null> {
  try {
    const raw = `https://raw.githubusercontent.com/${fullName}/${branch}`;
    const res = await fetch(`${raw}/README.md`, { signal: AbortSignal.timeout(8000) });
    const md = res.ok ? await res.text() : '';
    const m = md.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/) ?? md.match(/<img[^>]+src=["']([^"']+)["']/i);
    if (!m) return await treeImage(fullName, branch);
    const src = m[1];
    if (/^https?:\/\//.test(src)) return src;
    return `${raw}/${src.replace(/^\.?\//, '')}`;
  } catch {
    return null;
  }
}

export async function getProjectImage(): Promise<string | null> {
  'use cache';
  cacheLife({ stale: 600, revalidate: 3600, expire: 86400 });
  const full = project.repo.replace('https://github.com/', '');
  return readmeImage(full, 'HEAD');
}

const featuredName = project.repo.split('/').pop()?.toLowerCase();

// Other projects to show next to JalokDuitNow. A repository appears here once it has the "portfolio" topic on
// GitHub (repository page, gear icon next to About, Topics). Refreshes by itself about every hour.
export async function getPortfolioRepos(): Promise<Repo[]> {
  'use cache';
  cacheLife({ stale: 600, revalidate: 3600, expire: 86400 });

  try {
    const res = await fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100&sort=pushed`, {
      headers: headers(),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
    const repos = (await res.json()) as ApiRepo[];
    const picked = repos.filter((r) => !r.fork && !r.archived && r.topics?.includes('portfolio') && r.name.toLowerCase() !== featuredName);
    const images = await Promise.all(picked.map((r) => readmeImage(r.full_name, r.default_branch)));
    return picked.map((r, i) => ({
        image: images[i],
        name: r.name,
        description: r.description ?? '',
        url: r.html_url,
        language: r.language ?? 'Code',
        topics: (r.topics ?? []).filter((t) => t !== 'portfolio'),
        year: r.pushed_at.slice(0, 4),
      }));
  } catch {
    return [];
  }
}

export type Download = { label: string; file: string; url: string; size: string };
export type Release = { version: string; page: string; downloads: Download[] };
export type ManualGroup = { title?: string; steps: string[]; notes: string[] };
export type ProjectEntry = {
  slug: string;
  name: string;
  description: string;
  url: string;
  language: string;
  topics: string[];
  year: string;
  image: string | null;
  featured: boolean;
  release: Release | null;
  manual: ManualGroup[] | null;
};

export const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const mb = (bytes: number) => (bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(0)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);

// Installer file types we turn into buttons, in order. Plain archives only show when there is no installer.
const kinds: [RegExp, string][] = [
  [/\.dmg$/i, 'Download for macOS'],
  [/\.(msi|exe)$/i, 'Download for Windows'],
  [/\.(AppImage|deb|rpm)$/i, 'Download for Linux'],
  [/\.apk$/i, 'Download for Android'],
  [/\.(zip|jar)$/i, 'Download'],
];

async function getRelease(fullName: string): Promise<Release | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}/releases/latest`, {
      headers: headers(),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      tag_name?: string;
      html_url?: string;
      assets?: { name: string; browser_download_url: string; size: number }[];
    };
    const assets = data.assets ?? [];
    const used = new Set<string>();
    const downloads = kinds.flatMap(([re, label]) => {
      const a = assets.find((x) => re.test(x.name) && !used.has(x.name));
      if (!a || (label === 'Download' && used.size > 0)) return [];
      used.add(a.name);
      return [{ label, file: a.name, url: a.browser_download_url, size: mb(a.size) }];
    });
    return {
      version: data.tag_name ? data.tag_name.replace(/^v/i, '') : '',
      page: data.html_url ?? `https://github.com/${fullName}/releases`,
      downloads,
    };
  } catch {
    return null;
  }
}

const stripMd = (t: string) =>
  t
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();

// The install / usage section of a README as numbered steps. Tables and code blocks are left out.
function parseManual(md: string): ManualGroup[] | null {
  const sections = md.split(/^##\s+/m).slice(1);
  const sec = sections.find((x) => /^(unduh|pasang|install|download|getting started|usage|cara|how to|quick ?start|run)/i.test(x.split('\n')[0].trim()));
  if (!sec) return null;
  const groups: ManualGroup[] = [{ steps: [], notes: [] }];
  let fence = false;
  for (const raw of sec.split('\n').slice(1)) {
    const line = raw.trim();
    if (line.startsWith('```')) {
      fence = !fence;
      continue;
    }
    if (fence || !line || line.startsWith('|') || line.startsWith('<!--')) continue;
    const title = line.match(/^\*\*([^*]+?)\*\*:?$/) ?? line.match(/^###\s+(.+)/);
    if (title) {
      groups.push({ title: stripMd(title[1]), steps: [], notes: [] });
      continue;
    }
    const g = groups[groups.length - 1];
    const step = line.match(/^(?:\d+\.|[-*])\s+(.+)/);
    if (step) g.steps.push(stripMd(step[1]));
    else if (!line.startsWith('#')) g.notes.push(stripMd(line));
  }
  const out = groups.filter((g) => g.steps.length || g.notes.length).slice(0, 4);
  return out.length ? out.map((g) => ({ ...g, steps: g.steps.slice(0, 6), notes: g.notes.slice(0, 2) })) : null;
}

async function getText(url: string): Promise<string> {
  try {
    const res = await fetch(url, { headers: headers(), signal: AbortSignal.timeout(8000) });
    return res.ok ? await res.text() : '';
  } catch {
    return '';
  }
}

async function loadEntry(
  r: { name: string; description: string; url: string; language: string; topics: string[]; year: string; fullName: string; branch: string },
  featured: boolean
): Promise<ProjectEntry> {
  const raw = `https://raw.githubusercontent.com/${r.fullName}/${r.branch}`;
  const [image, release, md] = await Promise.all([readmeImage(r.fullName, r.branch), getRelease(r.fullName), getText(`${raw}/README.md`)]);
  return {
    slug: slugOf(r.name),
    name: r.name,
    description: r.description,
    url: r.url,
    language: r.language,
    topics: r.topics,
    year: r.year,
    image,
    featured,
    release,
    manual: md ? parseManual(md) : null,
  };
}

// Every project shown on the Dev page: the featured one first, then each repository tagged "portfolio".
// Screenshot, installers and install guide are all read from GitHub and refresh about hourly.
export async function getProjects(): Promise<ProjectEntry[]> {
  'use cache';
  cacheLife({ stale: 600, revalidate: 3600, expire: 86400 });

  const main = loadEntry(
    {
      name: project.name,
      description: project.summary,
      url: project.repo,
      language: 'Java',
      topics: project.stack,
      year: site.year,
      fullName: project.repo.replace('https://github.com/', ''),
      branch: 'HEAD',
    },
    true
  );
  let others: Promise<ProjectEntry>[] = [];
  try {
    const res = await fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100&sort=pushed`, {
      headers: headers(),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const repos = (await res.json()) as ApiRepo[];
      others = repos
        .filter((r) => !r.fork && !r.archived && r.topics?.includes('portfolio') && r.name.toLowerCase() !== featuredName)
        .map((r) =>
          loadEntry(
            {
              name: r.name,
              description: r.description ?? '',
              url: r.html_url,
              language: r.language ?? 'Code',
              topics: (r.topics ?? []).filter((t) => t !== 'portfolio'),
              year: r.pushed_at.slice(0, 4),
              fullName: r.full_name,
              branch: r.default_branch,
            },
            false
          )
        );
    }
  } catch {}
  return Promise.all([main, ...others]);
}
