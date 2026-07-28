import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import sharp from 'sharp'

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const publicDir = path.join(rootDir, 'public')

const BG = '#0F1117'
const TEAL = '#4A9E8E'
const AMBER = '#C9933A'
const INK = '#E8E6E1'

const faviconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${BG}" />
  <circle cx="14" cy="16" r="2" fill="${AMBER}" />
  <circle cx="50" cy="14" r="1.6" fill="${TEAL}" />
  <circle cx="50" cy="50" r="2" fill="${TEAL}" />
  <circle cx="12" cy="50" r="1.6" fill="${AMBER}" />
  <path d="M14 16 L50 14 M50 14 L50 50 M50 50 L12 50 M12 50 L14 16" stroke="${TEAL}" stroke-width="0.6" opacity="0.4" fill="none" />
  <text x="32" y="41" font-family="Space Grotesk, Arial, sans-serif" font-weight="700" font-size="26" fill="${INK}" text-anchor="middle">IB</text>
</svg>
`.trim()

const PHOTO_X = 760
const PHOTO_Y = 55
const PHOTO_W = 380
const PHOTO_H = 520
const PHOTO_RADIUS = 24

const ogBackgroundSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}" />
  ${Array.from({ length: 18 }, (_, i) => {
    const x = 50 + ((i * 97) % 680)
    const y = 40 + ((i * 173) % 560)
    const isAccent = i % 5 === 0
    return `<circle cx="${x}" cy="${y}" r="${isAccent ? 3 : 2}" fill="${isAccent ? AMBER : TEAL}" opacity="0.5" />`
  }).join('\n  ')}
  <rect x="0" y="0" width="1200" height="630" fill="none" stroke="${TEAL}" stroke-opacity="0.15" stroke-width="2" />
  <text x="90" y="300" font-family="Space Grotesk, Arial, sans-serif" font-weight="700" font-size="82" fill="${INK}">Igor Bione</text>
  <text x="90" y="358" font-family="Space Grotesk, Arial, sans-serif" font-weight="500" font-size="38" fill="${TEAL}">Cientista de Dados</text>
  <text x="90" y="418" font-family="Inter, Arial, sans-serif" font-size="24" fill="${INK}" opacity="0.7">Dados que viram decisão — e resultado mensurável.</text>
  <rect x="88" y="448" width="64" height="6" rx="3" fill="${AMBER}" />
</svg>
`.trim()

const photoMaskSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_W}" height="${PHOTO_H}">
  <rect width="${PHOTO_W}" height="${PHOTO_H}" rx="${PHOTO_RADIUS}" fill="#fff" />
</svg>
`.trim()

const photoBorderSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${PHOTO_W}" height="${PHOTO_H}">
  <rect x="1" y="1" width="${PHOTO_W - 2}" height="${PHOTO_H - 2}" rx="${PHOTO_RADIUS}" fill="none" stroke="${TEAL}" stroke-opacity="0.6" stroke-width="2" />
</svg>
`.trim()

async function generateFavicons() {
  await writeFile(path.join(publicDir, 'favicon.svg'), faviconSvg)

  const faviconBuffer = Buffer.from(faviconSvg)
  const sizes = [
    ['favicon-16x16.png', 16],
    ['favicon-32x32.png', 32],
    ['apple-touch-icon.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512],
  ]

  for (const [filename, size] of sizes) {
    await sharp(faviconBuffer, { density: 384 })
      .resize(size, size)
      .png()
      .toFile(path.join(publicDir, filename))
    console.log(`Generated ${filename}`)
  }
}

async function generateOgImage() {
  const photoPath = path.join(publicDir, 'foto.jpeg')
  let photoLayer = null

  try {
    const photoBuffer = await readFile(photoPath)
    const resizedPhoto = await sharp(photoBuffer)
      .resize(PHOTO_W, PHOTO_H, { fit: 'cover', position: 'top' })
      .toBuffer()

    const roundedPhoto = await sharp(resizedPhoto)
      .composite([{ input: Buffer.from(photoMaskSvg), blend: 'dest-in' }])
      .png()
      .toBuffer()

    photoLayer = roundedPhoto
  } catch {
    console.log('No public/foto.jpeg found — generating OG image without a photo.')
  }

  const composites = photoLayer
    ? [
        { input: photoLayer, left: PHOTO_X, top: PHOTO_Y },
        { input: Buffer.from(photoBorderSvg), left: PHOTO_X, top: PHOTO_Y },
      ]
    : []

  await sharp(Buffer.from(ogBackgroundSvg))
    .resize(1200, 630)
    .composite(composites)
    .png()
    .toFile(path.join(publicDir, 'og-image.png'))
  console.log('Generated og-image.png')
}

async function main() {
  await mkdir(publicDir, { recursive: true })
  await generateFavicons()
  await generateOgImage()
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
