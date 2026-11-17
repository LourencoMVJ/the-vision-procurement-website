import type { ComponentPropsWithoutRef } from 'react'
import { imageSrcSet, imageUrl } from '@/lib/images'

interface PictureProps extends Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'srcSet' | 'sizes'> {
  /** Nome base gerado pelo script de otimização (ex.: "hero"). */
  name: string
  widths: readonly number[]
  sizes: string
  alt: string
}

/** AVIF com fallback WebP, em várias larguras (o browser escolhe a mais adequada). */
export function Picture({ name, widths, sizes, alt, ...imgProps }: PictureProps) {
  const fallbackWidth = Math.max(...widths)

  return (
    <picture>
      <source type="image/avif" srcSet={imageSrcSet(name, widths, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={imageSrcSet(name, widths, 'webp')} sizes={sizes} />
      <img src={imageUrl(name, fallbackWidth, 'webp')} alt={alt} {...imgProps} />
    </picture>
  )
}
