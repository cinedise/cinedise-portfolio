import { NextResponse } from 'next/server';
import { getKeystaticEditor } from '@/lib/keystatic-auth';
import {
  ALLOWED_CONTENT_TYPES,
  MAX_UPLOAD_BYTES,
  MEDIA_FOLDERS,
  objectExists,
  presignUpload,
  publicUrl,
} from '@/lib/r2';

export const dynamic = 'force-dynamic';

// Lowercase, hyphenated path segment: "Wedding Reel 2" -> "wedding-reel-2".
function slugSegment(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s.-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '');
}

export async function GET() {
  const editor = await getKeystaticEditor();
  return NextResponse.json({ editor, folders: MEDIA_FOLDERS });
}

export async function POST(request: Request) {
  const editor = await getKeystaticEditor();
  if (!editor) {
    return NextResponse.json({ message: 'Sign in to Keystatic first.' }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
  }

  const folder = String(body.folder ?? '');
  if (!(MEDIA_FOLDERS as readonly string[]).includes(folder)) {
    return NextResponse.json({ message: 'Pick a folder from the list.' }, { status: 400 });
  }

  const subfolder = String(body.subfolder ?? '')
    .split('/')
    .map(slugSegment)
    .filter(Boolean)
    .join('/');

  const contentType = String(body.contentType ?? '');
  const extensions = ALLOWED_CONTENT_TYPES[contentType];
  if (!extensions) {
    return NextResponse.json(
      { message: 'Only JPG, PNG, WebP, AVIF, GIF, MP4, WebM and MOV files can be uploaded.' },
      { status: 400 }
    );
  }

  const size = Number(body.size);
  if (!Number.isFinite(size) || size <= 0 || size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ message: 'Files must be under 5 GB.' }, { status: 400 });
  }

  const rawName = String(body.filename ?? '');
  const dot = rawName.lastIndexOf('.');
  const base = slugSegment(dot > 0 ? rawName.slice(0, dot) : rawName);
  const ext = (dot > 0 ? rawName.slice(dot + 1) : '').toLowerCase();
  if (!base || !extensions.includes(ext)) {
    return NextResponse.json(
      { message: `The file name must end in .${extensions.join(' or .')}.` },
      { status: 400 }
    );
  }

  const key = [folder, subfolder, `${base}.${ext}`].filter(Boolean).join('/');
  if (key.length > 512) {
    return NextResponse.json({ message: 'That file path is too long.' }, { status: 400 });
  }

  if (body.replace !== true && (await objectExists(key))) {
    return NextResponse.json(
      { message: 'A file with this name already exists.', key, exists: true, url: publicUrl(key) },
      { status: 409 }
    );
  }

  const upload = await presignUpload(key, contentType);
  console.log(`media upload: ${editor.login} -> ${key} (${size} bytes)`);
  return NextResponse.json({ key, url: publicUrl(key), upload });
}
