import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { getAllProjects } from '@/data/projects';
import { isVideoFile, projectVideoSource } from '@/config/structured-data';
import { lastModified } from '@/lib/git-dates';

const BASE = siteConfig.company.url;

/** Each static page and the source files whose changes count as the page changing. */
const STATIC_PAGES: { path: string; sources: string[] }[] = [
  {
    path: '/',
    sources: [
      'src/app/(site)/page.tsx',
      'src/components/ProjectGrid.tsx',
      'src/components/TeamGrid.tsx',
    ],
  },
  { path: '/films', sources: ['src/app/(site)/films'] },
  { path: '/commercials', sources: ['src/app/(site)/commercials'] },
  { path: '/vfx', sources: ['src/app/(site)/vfx'] },
  { path: '/color', sources: ['src/app/(site)/color'] },
  { path: '/events', sources: ['src/app/(site)/events'] },
  { path: '/social-media', sources: ['src/app/(site)/social-media'] },
  { path: '/graphic-design', sources: ['src/app/(site)/graphic-design'] },
  { path: '/contact', sources: ['src/app/(site)/contact'] },
];

/** Next.js writes sitemap values into the XML as-is, so escape them here. */
function xml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map(({ path, sources }) => ({
    url: `${BASE}${path === '/' ? '' : path}`,
    lastModified: lastModified(...sources),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => {
    const images = [project.headerImage, ...project.galleryImages].filter(
      (url) => url && !isVideoFile(url)
    );

    const source = projectVideoSource(project);
    const videos =
      source && project.headerImage
        ? [
            {
              title: xml(project.title),
              description: xml(project.description),
              thumbnail_loc: xml(project.headerImage),
              content_loc: source.contentUrl && xml(source.contentUrl),
              player_loc: source.embedUrl && xml(source.embedUrl),
            },
          ]
        : undefined;

    return {
      url: `${BASE}/${project.slug}`,
      lastModified: lastModified(`src/content/projects/${project.slug}.json`),
      changeFrequency: 'yearly',
      priority: 0.6,
      images: images.map(xml),
      videos,
    };
  });

  return [...staticEntries, ...projectEntries];
}
