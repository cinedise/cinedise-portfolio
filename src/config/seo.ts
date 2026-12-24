import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { CDN_BASE } from '@/config/content';

export const SITE_DESCRIPTION =
  'Cinedise Studio is a Mumbai-based film and video production studio creating commercials, short films, VFX, color grading, event films and social media content for brands across India.';

/** Used for link previews (WhatsApp, LinkedIn, X) when a page doesn't set its own image. */
export const DEFAULT_SHARE_IMAGE = `${CDN_BASE}/category-thumbnails/category-1.jpg`;

interface PageMetadataInput {
  title: string;
  description: string;
  /** Path of the page, starting with "/". Used for the canonical URL. */
  path: string;
  image?: string;
}

/**
 * Builds page metadata with a canonical URL and consistent Open Graph / Twitter tags.
 * A page's `openGraph` replaces the root layout's entirely, so shared fields live here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
}: PageMetadataInput): Metadata {
  const images = [{ url: image }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.company.name,
      locale: 'en_IN',
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
