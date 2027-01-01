import type { ImgHTMLAttributes } from 'react';
import { BASE } from '../pages';
import photos from '../photos.json';

export type PhotoName = keyof typeof photos;

interface PhotoProps extends ImgHTMLAttributes<HTMLImageElement> {
  name: PhotoName;
  /** How wide the photo is shown, so the browser downloads the smallest file that is sharp. */
  sizes: string;
  position?: string;
}

export default function Photo({ name, position, style, alt = '', loading = 'lazy', ...rest }: PhotoProps) {
  const { slug, w, h, widths } = photos[name];
  const url = (width: number) => `${BASE}photos/${slug}-${width}.webp`;
  return (
    <img
      {...rest}
      alt={alt}
      loading={loading}
      decoding="async"
      width={w}
      height={h}
      srcSet={widths.map((x) => `${url(x)} ${x}w`).join(', ')}
      src={url(widths[widths.length - 1])}
      style={{ objectPosition: position, ...style }}
    />
  );
}
