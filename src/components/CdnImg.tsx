import { getImageProps } from 'next/image';
import type { ImgHTMLAttributes } from 'react';
import { CDN_BASE } from '@/config/content';

type Props = ImgHTMLAttributes<HTMLImageElement> & { src?: string };

/*
 * A plain <img> (so the theme's parallax, isotope and lightgallery scripts keep working) that lets
 * the browser pick a resized copy of a CDN image through Next's image optimizer. CDN originals are
 * up to 3840px wide and several MB, which phones would otherwise download in full.
 *
 * `sizes` defaults to the full screen width. Pass a smaller value where the image is narrower.
 * Images from anywhere other than the CDN are rendered unchanged.
 */
export default function CdnImg({ src, sizes = '100vw', alt = '', ...rest }: Props) {
  if (!src || !src.startsWith(CDN_BASE) || /\.(svg|gif)(\?|$)/i.test(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...rest} />;
  }

  // Width and height only feed the srcset widths here. They are left off the element so the
  // theme's CSS keeps sizing every image, as it did for the plain <img> tags.
  const {
    props: { srcSet, src: fallbackSrc },
  } = getImageProps({ src, alt, width: 3840, height: 2160, sizes, quality: 75 });

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={fallbackSrc} srcSet={srcSet} sizes={sizes} alt={alt} decoding="async" {...rest} />
  );
}
