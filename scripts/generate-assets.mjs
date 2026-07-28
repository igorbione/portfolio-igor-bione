import { mkdir, writeFile } from 'node:fs/promises'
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

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}" />
  ${Array.from({ length: 26 }, (_, i) => {
    const x = 60 + ((i * 137) % 1100)
    const y = 60 + ((i * 251) % 520)
    const isAccent = i % 5 === 0
    return `<circle cx="${x}" cy="${y}" r="${isAccent ? 3 : 2}" fill="${isAccent ? AMBER : TEAL}" opacity="0.55" />`
  }).join('\n  ')}
  <rect x="0" y="0" width="1200" height="630" fill="none" stroke="${TEAL}" stroke-opacity="0.15" stroke-width="2" />
  <text x="90" y="300" font-family="Space Grotesk, Arial, sans-serif" font-weight="700" font-size="88" fill="${INK}">Igor Bione</text>
  <text x="90" y="360" font-family="Space Grotesk, Arial, sans-serif" font-weight="500" font-size="40" fill="${TEAL}">Cientista de Dados</text>
  <text x="90" y="420" font-family="Inter, Arial, sans-serif" font-size="26" fill="${INK}" opacity="0.7">Dados que viram decisão — e resultado mensurável.</text>
  <rect x="88" y="450" width="64" height="6" rx="3" fill="${AMBER}" />
</svg>
`.trim()

async function main() {
  await mkdir(publicDir, { recursive: true })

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

  await sharp(Buffer.from(ogSvg)).resize(1200, 630).png().toFile(path.join(publicDir, 'og-image.png'))
  console.log('Generated og-image.png')
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
