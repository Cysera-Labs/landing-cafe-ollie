import sharp from 'sharp'
import { stat } from 'node:fs/promises'
import path from 'node:path'

// Width is chosen from how large each photo renders in the layout, at 2x density.
const jobs = [
  ['hero.jpg', 1400],        // hero, half of the 1152px container
  ['storefront.jpg', 1100],  // about collage, full column width
  ['interior.jpg', 900],     // about collage and gallery
  ['interior-2.jpg', 900],   // about collage and gallery
  ['butadon.jpg', 1000],     // menu image and gallery
  ['spread.jpg', 1000],      // menu image and gallery
  ['drinks.jpg', 800],       // gallery only
  ['salad.jpg', 800],        // gallery only
]

let totalBefore = 0
let totalAfter = 0

for (const [file, width] of jobs) {
  const input = path.join('public/images', file)
  const output = input.replace(/\.jpg$/, '.webp')

  const before = (await stat(input)).size
  const info = await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 76, effort: 6 })
    .toFile(output)

  totalBefore += before
  totalAfter += info.size

  console.log(
    `${file.padEnd(16)} ${(before / 1024).toFixed(0).padStart(5)}KB -> ` +
      `${path.basename(output).padEnd(18)} ${info.width}x${info.height} ` +
      `${(info.size / 1024).toFixed(0).padStart(4)}KB`
  )
}

console.log(
  `\nTotal: ${(totalBefore / 1024 / 1024).toFixed(2)}MB -> ` +
    `${(totalAfter / 1024 / 1024).toFixed(2)}MB`
)
