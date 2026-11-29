/**
 * Music examples cut from public-domain scans (Internet Archive) — the images live in
 * `public/scans/<book>/`, the list of examples in `scans/<book>.json` (generated, loaded on demand).
 */
export interface ScanFile { f: string; w: number; h: number }
/**
 * `n`: running number; `page`: printed page (`vol`: the volume, for books whose volumes are paged separately, like Kirnberger II); `ex`: the book's example numbers shown in the image, only when
 * they were read reliably (Albrechtsberger) — otherwise the caption gives the page alone; `label`: a ready caption (bar ranges of a score).
 */
export interface ScanItem { n: number; page: number; ex?: number[]; sd?: number; label?: string; files: ScanFile[]; vol?: number }

export const SCAN_BOOKS: Record<string, { source: string; url: string; unit: 'ex' | 'page' | 'fig'; exWord?: string; small?: number; v?: number }> = {
  albrechtsberger: { source: 'Albrechtsberger, Collected Writings (Novello, 1855)', url: 'https://archive.org/details/jgalbrechtsberg00albrgoog', unit: 'ex' },
  fux: { source: 'Fux, Practical Rules for Learning Composition', url: 'https://archive.org/details/practicalrulesfo00fuxj', unit: 'page' },
  neuhaus: { source: 'Neuhaus, The Art of Piano Playing (Kahn & Averill, 1993)', url: '', unit: 'fig', small: 0.5 },
  taneev: { source: 'Phạm Tú Hương, Phức điệu nghiêm khắc (Nhạc viện Hà Nội, 1991)', url: '', unit: 'ex', exWord: 'Thí dụ' },
  rimsky: { source: 'Rimsky-Korsakov, Практический учебник гармонии (Lan\' – Planeta muzyki, 2014)', url: '', unit: 'ex' },
  kirnberger: { source: 'Kirnberger, Die Kunst des reinen Satzes in der Musik, Phần I (Berlin & Königsberg, 1774)', url: 'https://archive.org/details/diekunstdesreine00kirn', unit: 'ex' },
  kirnberger2: { source: 'Kirnberger, Die Kunst des reinen Satzes in der Musik, Phần II (Berlin & Königsberg, 1776 – 1779)', url: 'https://archive.org/details/diekunstdesreine02kirn', unit: 'ex' },
  scriabin2: { source: 'Scriabin, Sonate-Fantaisie Op. 19 (Belaieff, 1898)', url: 'https://imslp.org/wiki/Piano_Sonata_No.2,_Op.19_(Scriabin,_Aleksandr)', unit: 'page', v: 2 },
}

const loaders: Record<string, () => Promise<{ default: ScanItem[] }>> = {
  albrechtsberger: () => import('./scans/albrechtsberger.json'),
  fux: () => import('./scans/fux.json'),
  taneev: () => import('./scans/taneev.json'),
  neuhaus: () => import('./scans/neuhaus.json'),
  scriabin2: () => import('./scans/scriabin2.json'),
  rimsky: () => import('./scans/rimsky.json'),
  kirnberger: () => import('./scans/kirnberger.json'),
  kirnberger2: () => import('./scans/kirnberger2.json'),
}
const cache = new Map<string, Promise<ScanItem[]>>()
export function loadScans(book: string): Promise<ScanItem[]> {
  if (!loaders[book]) return Promise.resolve([])
  if (!cache.has(book)) cache.set(book, loaders[book]().then((m) => m.default))
  return cache.get(book)!
}

/** Display width: books whose small figures were drawn as inline glyphs (Neuhaus's rhythm figures) show them at a fraction of their pixel size. */
export const scanWidth = (book: string, w: number) => (SCAN_BOOKS[book]?.small && w < 700 ? Math.round(w * SCAN_BOOKS[book].small!) : w)

// scans are cached CacheFirst under their URL; bump `v` when a book's images are redrawn under the same names
export const scanUrl = (book: string, f: string) => `${import.meta.env.BASE_URL}scans/${book}/${f}${SCAN_BOOKS[book]?.v ? `?v=${SCAN_BOOKS[book].v}` : ''}`

export function scanLabel(book: string, it: ScanItem) {
  const meta = SCAN_BOOKS[book]
  const tr = it.vol ? `tập ${it.vol}, tr.` : 'tr.'
  if (it.label) return `${it.label} · ${tr} ${it.page}`
  if (meta?.unit === 'fig') return `Hình ${it.n - 1}`
  if (meta?.unit !== 'ex') return `${tr.replace('t', 'T')} ${it.page} · khối ${it.n}`
  if (it.ex?.length) return `${meta.exWord ?? 'Ví dụ'} ${it.ex.join(', ')} · ${tr} ${it.page}`
  return it.sd ? `Sơ đồ ${it.sd} · ${tr} ${it.page}` : `${tr[0].toUpperCase()}${tr.slice(1)} ${it.page}`
}

/**
 * One item by reference: "117" = the book's example 117; "#523" = item 523 (unnumbered crops); "sd30" = diagram 30;
 * "10.2" = page 10, block 2 (books counted by page, like Fux).
 */
export function findScan(all: ScanItem[], ref: string) {
  if (ref.startsWith('#')) return all.find((it) => it.n === Number(ref.slice(1)))
  if (ref.startsWith('sd')) return all.find((it) => it.sd === Number(ref.slice(2)))
  if (ref.includes('.')) {
    const [page, n] = ref.split('.').map(Number)
    return all.find((it) => it.page === page && it.n === n)
  }
  const n = Number(ref)
  return all.find((it) => it.ex?.includes(n))
}
