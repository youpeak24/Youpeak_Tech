/**
 * Creates the responsive AVIF/WebP versions of project screenshots and the horizontal logo files.
 * Run after adding or replacing public/projects/<name>.jpg:  npm run images
 */
import { readdirSync } from 'node:fs'
import sharp from 'sharp'

const dir = 'public/projects'
const jobs = readdirSync(dir).filter((f) => f.endsWith('.jpg')).flatMap((f) => {
  const base = `${dir}/${f.replace('.jpg', '')}`
  return [480, 800, 1200].flatMap((w) => [
    sharp(`${dir}/${f}`).resize(w).avif({ quality: 52, effort: 5 }).toFile(`${base}-${w}.avif`),
    sharp(`${dir}/${f}`).resize(w).webp({ quality: 74, effort: 5 }).toFile(`${base}-${w}.webp`),
  ])
})

// The official logo stacks a small wordmark under the mark, which is unreadable at navbar size. These
// files use the same artwork split in two so the site can set them side by side.
const logo = 'public/youpeak-technologies-logo.png'
const { width, height } = await sharp(logo).metadata()
const split = Math.round(height * 0.795)
const mark = await sharp(logo).extract({ left: 0, top: 0, width, height: split }).png().toBuffer()
const word = await sharp(logo).extract({ left: 0, top: split, width, height: height - split }).png().toBuffer()
const markTrim = await sharp(mark).trim({ threshold: 8 }).png().toBuffer()
const wordTrim = await sharp(word).trim({ threshold: 8 }).png().toBuffer()
jobs.push(
  sharp(markTrim).resize({ height: 112 }).webp({ quality: 88 }).toFile('public/brand/mark.webp'),
  sharp(wordTrim).resize({ height: 48 }).webp({ quality: 90 }).toFile('public/brand/wordmark-dark.webp'),
)
await Promise.all(jobs)
console.log(`wrote ${jobs.length} files`)
