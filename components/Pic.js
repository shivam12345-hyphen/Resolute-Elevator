import Image from 'next/image';
import { isHost } from '../lib/content';

// next/image for the site's own media, a plain <img> for anything hosted elsewhere or not optimisable.
export default function Pic({ src, alt = '', fill, width, height, sizes, quality = 85, priority, className, style }) {
  if (!src) return null;
  const bare = !isHost(src) || /\.(svg|gif)(\?|$)/i.test(src);
  if (bare) {
    return fill
      ? <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} className={className} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style }} />
      : <img src={src} alt={alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} className={className} style={style} />;
  }
  return fill
    ? <Image src={src} alt={alt} fill sizes={sizes} quality={quality} priority={priority} className={className} style={style} />
    : <Image src={src} alt={alt} width={width || 1200} height={height || 800} sizes={sizes} quality={quality} priority={priority} className={className} style={style} />;
}
