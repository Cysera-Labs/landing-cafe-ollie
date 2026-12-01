import sharp from 'sharp'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const htmlPath = 'index.html'
const imageDir = 'public/images'
const names = [
  'hero',
  'storefront',
  'interior',
  'interior-2',
  'butadon',
  'spread',
  'drinks',
  'salad',
]

const sizes = {}
for (const name of names) {
  const meta = await sharp(path.join(imageDir, `${name}.webp`)).metadata()
  sizes[name] = { width: meta.width, height: meta.height }
}

let html = await readFile(htmlPath, 'utf8')
let updated = 0

html = html.replace(/<img\b[\s\S]*?\/>/g, (tag) => {
  const match = tag.match(/src="\/images\/([^"]+)\.jpg"/)
  if (!match) return tag

  const name = match[1]
  const size = sizes[name]
  if (!size) throw new Error(`No WebP found for ${name}`)

  updated += 1
  return tag
    .replace(`/images/${name}.jpg`, `/images/${name}.webp`)
    .replace(/width="\d+"/, `width="${size.width}"`)
    .replace(/height="\d+"/, `height="${size.height}"`)
})

await writeFile(htmlPath, html, 'utf8')
console.log(`Updated ${updated} image references`)
