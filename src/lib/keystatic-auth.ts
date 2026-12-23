import 'server-only';
import { cookies } from 'next/headers';

const REPO = 'cinedise/cinedise-portfolio';

// The person signed in to Keystatic (GitHub mode), if they can push to the site repo.
// Keystatic keeps the GitHub user token in the `keystatic-gh-access-token` cookie.
export async function getKeystaticEditor(): Promise<{ login: string; avatarUrl?: string } | null> {
  const token = (await cookies()).get('keystatic-gh-access-token')?.value;
  if (!token) return null;

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'cinedise-media-upload',
  };
  const [repoRes, userRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${REPO}`, { headers, cache: 'no-store' }),
    fetch('https://api.github.com/user', { headers, cache: 'no-store' }),
  ]);
  if (!repoRes.ok || !userRes.ok) return null;

  const repo = (await repoRes.json()) as { permissions?: { push?: boolean } };
  if (!repo.permissions?.push) return null;
  const user = (await userRes.json()) as { login?: string; avatar_url?: string };
  return user.login ? { login: user.login, avatarUrl: user.avatar_url } : null;
}
