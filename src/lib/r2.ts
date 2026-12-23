import 'server-only';
import { AwsClient } from 'aws4fetch';
import { CDN_BASE } from '@/config/content';

// Media bucket behind CDN_BASE (media.cinedise.com). Keys map 1:1 to URL paths.
export const R2_BUCKET = 'cinedise-media';
const R2_ENDPOINT = 'https://52f21b210947ce777e7f0f69af219599.r2.cloudflarestorage.com';

export const MEDIA_CACHE_CONTROL = 'public, max-age=86400';

// Top-level folders already used in the bucket, plus a catch-all.
export const MEDIA_FOLDERS = [
  'about',
  'brands',
  'category-thumbnails',
  'color',
  'commercials',
  'events',
  'films',
  'graphic',
  'motion',
  'projects',
  'social-media',
  'team',
  'ui',
  'vfx',
  'uploads',
] as const;

export const ALLOWED_CONTENT_TYPES: Record<string, string[]> = {
  'image/jpeg': ['jpg', 'jpeg'],
  'image/png': ['png'],
  'image/webp': ['webp'],
  'image/avif': ['avif'],
  'image/gif': ['gif'],
  'video/mp4': ['mp4'],
  'video/webm': ['webm'],
  'video/quicktime': ['mov'],
};

// R2 accepts single PUT uploads up to 5 GiB minus 5 MiB.
export const MAX_UPLOAD_BYTES = 5 * 1024 ** 3 - 5 * 1024 ** 2;

let client: AwsClient | null = null;

function r2(): AwsClient {
  if (!client) {
    const accessKeyId = process.env.R2_ACCESS_KEY_ID;
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
    if (!accessKeyId || !secretAccessKey) {
      throw new Error('R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY must be set');
    }
    client = new AwsClient({ accessKeyId, secretAccessKey, service: 's3', region: 'auto' });
  }
  return client;
}

function objectUrl(key: string): string {
  const path = key.split('/').map(encodeURIComponent).join('/');
  return `${R2_ENDPOINT}/${R2_BUCKET}/${path}`;
}

export function publicUrl(key: string): string {
  return `${CDN_BASE}/${key.split('/').map(encodeURIComponent).join('/')}`;
}

export async function objectExists(key: string): Promise<boolean> {
  const res = await r2().fetch(objectUrl(key), { method: 'HEAD' });
  if (res.status === 404) return false;
  if (res.ok) return true;
  throw new Error(`R2 HEAD ${key} failed with ${res.status}`);
}

// A presigned PUT URL. The browser must send exactly these headers with the upload.
export async function presignUpload(
  key: string,
  contentType: string
): Promise<{ url: string; headers: Record<string, string> }> {
  const headers = { 'content-type': contentType, 'cache-control': MEDIA_CACHE_CONTROL };
  const url = new URL(objectUrl(key));
  url.searchParams.set('X-Amz-Expires', '3600');
  const signed = await r2().sign(new Request(url, { method: 'PUT', headers }), {
    aws: { signQuery: true, allHeaders: true },
  });
  return { url: signed.url, headers };
}
