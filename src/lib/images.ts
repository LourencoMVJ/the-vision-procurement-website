/** Ficheiros gerados por scripts/optimize-images.mjs: `<nome>-<largura>.<avif|webp>`. */
const files = import.meta.glob<string>('/src/assets/img/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export type ImageFormat = 'avif' | 'webp'

export function imageUrl(name: string, width: number, format: ImageFormat): string {
  const url = files[`/src/assets/img/${name}-${width}.${format}`]
  if (!url) {
    throw new Error(
      `Imagem em falta: ${name}-${width}.${format}. Corra scripts/optimize-images.mjs.`,
    )
  }
  return url
}

export function imageSrcSet(name: string, widths: readonly number[], format: ImageFormat): string {
  return widths.map((width) => `${imageUrl(name, width, format)} ${width}w`).join(', ')
}
