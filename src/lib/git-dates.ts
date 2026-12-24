import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

/**
 * Last-modified dates for the sitemap, read from git history at build time.
 *
 * Vercel builds from a shallow clone. There, a file that hasn't changed in the fetched commits
 * reports the clone's oldest commit, which is not its real date. Those files (and any file when
 * git isn't available) get no date: Google ignores lastmod values that aren't accurate.
 */

let shallowCommits: Set<string> | null = null;

function getShallowCommits(): Set<string> {
  if (shallowCommits) return shallowCommits;
  const file = path.join(process.cwd(), '.git', 'shallow');
  shallowCommits = new Set(
    existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : []
  );
  return shallowCommits;
}

const cache = new Map<string, Date | undefined>();

/** The date of the last commit that changed any of these paths (relative to the repo root). */
export function lastModified(...paths: string[]): Date | undefined {
  const key = paths.join('\0');
  if (cache.has(key)) return cache.get(key);

  let date: Date | undefined;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%H %cI', '--', ...paths], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const [hash, iso] = out.split(' ');
    if (hash && iso && !getShallowCommits().has(hash)) date = new Date(iso);
  } catch {
    // git not installed or not a repository: leave the date out.
  }

  cache.set(key, date);
  return date;
}
