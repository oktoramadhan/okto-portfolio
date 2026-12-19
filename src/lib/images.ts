import fs from 'node:fs';
import path from 'node:path';

const exts = ['png', 'jpg', 'jpeg', 'webp', 'avif'];

// Looks for public/projects/<name>.(png|jpg|jpeg|webp|avif), name in lowercase.
// Returns the public URL, or null so the caller can use its drawn fallback.
export function projectImage(name: string): string | null {
  const slug = name.toLowerCase();
  for (const ext of exts) {
    if (fs.existsSync(path.join(process.cwd(), 'public', 'projects', `${slug}.${ext}`))) {
      return `/projects/${slug}.${ext}`;
    }
  }
  return null;
}
