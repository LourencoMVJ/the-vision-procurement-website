// Gera versões otimizadas (avif + webp) das imagens originais em src/assets.
// Uso: node scripts/optimize-images.mjs
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'src/assets'
const OUT = 'src/assets/img'

// AVIF (principal) + WebP (fallback). Cada foto sai em duas larguras (mobile e desktop).
const AVIF_QUALITY = 70
const WEBP_QUALITY = 86

const photos = [
  { in: 'Porto Global ao Amanhecer.png', out: 'hero', widths: [1024, 1672] },
  { in: 'Porto Industrial ao Pôr do Sol.png', out: 'cta-porto', widths: [1280, 1920] },
  { in: 'Jato Comercial Sobre Nuvens ao Entardecer.png', out: 'modo-aereo', widths: [640, 1080] },
  { in: 'Navio cargueiro ao pôr do sol_en.png', out: 'modo-maritimo', widths: [640, 1080] },
  { in: 'Caminhão contêiner ao pôr do sol.png', out: 'modo-misto', widths: [640, 1080] },
  { in: 'Materiais de Construção em Destaque.png', out: 'prod-construcao', widths: [480, 800] },
  { in: 'Equipamentos Industriais em Destaque.png', out: 'prod-equipamentos', widths: [480, 800] },
  {
    in: 'Conjunto de Móveis para Escritório Moderno.png',
    out: 'prod-mobiliario',
    widths: [480, 800],
  },
  {
    in: 'Conjunto de tecnologia moderna em branco.png',
    out: 'prod-eletronicos',
    widths: [480, 800],
  },
  { in: 'Peças Automóveis Metálicas em Estúdio.png', out: 'prod-pecas', widths: [480, 800] },
  {
    in: 'Estação de Embalagem Organizada no Armazém.png',
    out: 'prod-suprimentos',
    widths: [480, 800],
  },
]

// Logótipo: o PNG original já tem alfa; só normalizamos as cores.
// Gera uma versão normal (sobre claro) e uma versão clara (sobre escuro),
// onde o preto/cinza passa a branco e o dourado se mantém.
async function buildLogos() {
  const input = path.join(SRC, 'Logotipo The Vision Procurement.png')
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const dark = Buffer.from(data)
  const light = Buffer.from(data)

  const GOLD = [166, 132, 50]
  const INK = [17, 17, 17]
  const WHITE = [255, 255, 255]
  let minX = info.width
  let minY = info.height
  let maxX = 0
  let maxY = 0

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const b = data[i + 2]
    const alpha = data[i + 3]
    const isGold = r - b > 40
    dark.set(isGold ? GOLD : INK, i)
    light.set(isGold ? GOLD : WHITE, i)
    dark[i + 3] = alpha
    light[i + 3] = alpha

    if (alpha > 40) {
      const px = (i / 4) % info.width
      const py = Math.floor(i / 4 / info.width)
      minX = Math.min(minX, px)
      maxX = Math.max(maxX, px)
      minY = Math.min(minY, py)
      maxY = Math.max(maxY, py)
    }
  }

  const raw = { raw: { width: info.width, height: info.height, channels: 4 } }
  const region = { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 }
  const save = async (buffer, name) =>
    sharp(buffer, raw)
      .extract(region)
      .resize({ width: 900, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUT, name))

  await save(dark, 'logo.png')
  await save(light, 'logo-light.png')
}

await mkdir(OUT, { recursive: true })

for (const p of photos) {
  for (const width of p.widths) {
    const base = sharp(path.join(SRC, p.in)).resize({ width, withoutEnlargement: true })
    const avif = await base
      .clone()
      .avif({ quality: AVIF_QUALITY, effort: 6 })
      .toFile(path.join(OUT, `${p.out}-${width}.avif`))
    const webp = await base
      .clone()
      .webp({ quality: WEBP_QUALITY, effort: 6 })
      .toFile(path.join(OUT, `${p.out}-${width}.webp`))
    console.log(
      `${p.out}-${width}  ${avif.width}x${avif.height}  avif ${(avif.size / 1024).toFixed(0)} KB  webp ${(webp.size / 1024).toFixed(0)} KB`,
    )
  }
}

await buildLogos()
console.log('logo.png e logo-light.png gerados')
