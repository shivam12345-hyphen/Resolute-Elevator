import Image from 'next/image';
import type { CSSProperties } from 'react';
import { isHost } from '../lib/content';

interface PicProps {
  src?: string;
  alt?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  quality?: number;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}

// next/image for the site's own media, a plain <img> for anything hosted elsewhere or not optimisable.
export default function Pic({ src, alt = '', fill, width, height, sizes, quality = 85, priority, className, style }: PicProps) {
  if (!src) return null;
  const bare = !isHost(src) || /\.(svg|gif)(\?|$)/i.test(src);
  if (bare) {
    // Plain <img> on purpose: SVG / GIF files and pictures hosted elsewhere cannot go through the image optimiser.
    /* eslint-disable @next/next/no-img-element */
    return fill
      ? <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} className={className} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style }} />
      : <img src={src} alt={alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} className={className} style={style} />;
    /* eslint-enable @next/next/no-img-element */
  }
  return fill
    ? <Image src={src} alt={alt} fill sizes={sizes} quality={quality} priority={priority} className={className} style={style} />
    : <Image src={src} alt={alt} width={width || 1200} height={height || 800} sizes={sizes} quality={quality} priority={priority} className={className} style={style} />;
}
