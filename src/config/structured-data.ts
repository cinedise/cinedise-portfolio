/**
 * schema.org structured data (JSON-LD) builders.
 * Validate changes with https://search.google.com/test/rich-results
 */
import { siteConfig } from '@/config/site';
import { SITE_DESCRIPTION } from '@/config/seo';
import { brandingAssets } from '@/config/content';
import type { Project } from '@/types/project';

const SITE_URL = siteConfig.company.url;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path === '/' ? '' : path}`;
}

/** Category listing pages, keyed by project category. */
export const CATEGORY_PAGES: Record<string, { name: string; path: string }> = {
  Commercial: { name: 'Commercials', path: '/commercials' },
  VFX: { name: 'VFX', path: '/vfx' },
  Events: { name: 'Events', path: '/events' },
  'Social Media': { name: 'Social Media', path: '/social-media' },
  Films: { name: 'Films', path: '/films' },
  Color: { name: 'Color', path: '/color' },
  'Graphic Design': { name: 'Graphic Design', path: '/graphic-design' },
};

/** The studio as a local business, plus the website it owns. Rendered on every page. */
export function organizationSchema() {
  const { company, contact, social, address } = siteConfig;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ORG_ID,
        name: company.name,
        url: SITE_URL,
        logo: absoluteUrl(brandingAssets.logoDark),
        image: absoluteUrl(brandingAssets.logoDark),
        description: SITE_DESCRIPTION,
        slogan: company.tagline,
        email: contact.email,
        telephone: contact.phones[0].number,
        address: { '@type': 'PostalAddress', ...address },
        areaServed: [
          { '@type': 'City', name: 'Mumbai' },
          { '@type': 'Country', name: 'India' },
        ],
        contactPoint: contact.phones.map((phone) => ({
          '@type': 'ContactPoint',
          telephone: phone.number,
          email: contact.email,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        })),
        sameAs: Object.values(social).map((s) => s.url.split('?')[0]),
        knowsAbout: [
          'Video production',
          'Commercial production',
          'Short films',
          'Visual effects',
          'Color grading',
          'Event videography',
          'Social media video',
          'Graphic design',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: company.name,
        inLanguage: 'en-IN',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

/** Breadcrumb trail. Home is added automatically. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const trail = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Breadcrumbs for a category listing page, e.g. Home › Commercials. */
export function categoryBreadcrumbSchema(name: string, path: string) {
  return breadcrumbSchema([{ name, path }]);
}

/** Breadcrumbs, the project as a creative work, and its video when there is one. */
export function projectSchema(project: Project) {
  const path = `/${project.slug}`;
  const url = absoluteUrl(path);
  const category = CATEGORY_PAGES[project.category];
  const graph: object[] = [];

  graph.push(breadcrumbSchema([...(category ? [category] : []), { name: project.title, path }]));

  const work: Record<string, unknown> = {
    '@type': 'CreativeWork',
    '@id': `${url}#work`,
    name: project.title,
    url,
    description: project.description,
    genre: project.category,
    dateCreated: project.year,
    creator: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    image: [project.headerImage, ...project.galleryImages].filter(Boolean),
  };

  const video = videoSchema(project, url);
  if (video) work.video = { '@id': video['@id'] };

  graph.push(work);
  if (video) graph.push(video);

  return {
    '@context': 'https://schema.org',
    // Nodes inside @graph inherit @context from the wrapper.
    '@graph': graph.map((node) => ({ ...node, '@context': undefined })),
  };
}

function videoSchema(project: Project, pageUrl: string): Record<string, unknown> | null {
  // Google requires a thumbnail for VideoObject.
  if (!project.headerImage) return null;

  const base = {
    '@type': 'VideoObject',
    '@id': `${pageUrl}#video`,
    name: project.title,
    description: project.description,
    thumbnailUrl: [project.headerImage],
    // Only the project year is stored. Google accepts an ISO 8601 year but may suggest a full date.
    uploadDate: project.year,
    publisher: { '@id': ORG_ID },
  };

  const source = projectVideoSource(project);
  if (!source) return null;
  return { ...base, ...source };
}

/**
 * Where a project's main video lives: a YouTube or Drive player (embedUrl) or a video
 * file (contentUrl). Shared by the structured data and the video sitemap.
 */
export function projectVideoSource(
  project: Project
): { embedUrl?: string; contentUrl?: string; url?: string } | null {
  if (project.videoYoutubeId) {
    return {
      embedUrl: `https://www.youtube.com/embed/${project.videoYoutubeId}`,
      url: `https://www.youtube.com/watch?v=${project.videoYoutubeId}`,
    };
  }

  const src = project.videoEmbedUrl;
  if (!src) return null;
  if (isVideoFile(src)) return { contentUrl: src };
  return { embedUrl: src };
}

export function isVideoFile(url: string): boolean {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url);
}
