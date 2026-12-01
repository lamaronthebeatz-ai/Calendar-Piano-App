/**
 * The rule checker for two-voice strict counterpoint and its vertical-shifting versions (Iv).
 * Every rule quotes the library's "Phức điệu nghiêm khắc" articles; `ref` is the article slug.
 * A combination is valid when the original (NT) and every version (BT) obey the simple two-voice rules
 * (doi-vi-chuyen-dong-chieu-doc: "cả nguyên thể lẫn biến thể đều phải đúng luật đối vị đơn giản"),
 * so the Iv preparation tables follow from checking each version on its own.
 */
import {
  barQ, consonant, interval, isPerfect, letterOf, makeVersion, melodicOk, noteAt, notesOf, perfectClass, strength, isOriginal, upperLower,
  type Extra, type Interval, type Key, type Meter, type Motion, type Note, type Seg, type Shift, type Version,
} from './model'

export type VersionSpec = { shift: Shift; motion: Motion; label: string } & Extra
export type Problem = {
  key: Key
  meter: Meter
  /** the given voice (đề) */
  given: Seg[]
  /** whether the given voice is voice I (upper) or II (lower) in the original */
  givenIs: 'I' | 'II'
  /** times (in quarters) where the original must sound a dissonance (✱) */
  stars: number[]
  /** biến thể to satisfy besides the original */
  versions: VersionSpec[]
  /** strong-beat dissonances in the original only where ✱ asks for them */
  starsOnly: boolean
  /** a teacher's allowance the book does not make: a quarter note may prepare (and be tied into) a suspension */
  quarterPrep?: boolean
  /** length of the piece when `given` is only known in part (one pair of a three- or four-voice search) */
  total?: number
  /** judge only the vertical rules (the line rules of each voice are checked once, elsewhere) */
  noLine?: boolean
  /** one pair inside three or four voices (tr. 37–45): `fourthOk` — an upper pair, where the perfect fourth counts as
   *  a consonance; `outer` — the outer pair, where similar motion into a perfect consonance with a leap in the top
   *  voice is forbidden; `hiddenHard` — similar motion into a perfect consonance forbidden outright (complex
   *  counterpoint: a pair that is the outer pair in some version) */
  pair?: { fourthOk?: boolean; outer?: boolean; hiddenHard?: boolean }
  /** this pair belongs to a VERSION of a three- or four-voice combination (allowances for versions apply) */
  inVersion?: boolean
}

export type RuleId =
  | 'crossing' | 'dis-both' | 'dis-strong' | 'dis-weak' | 'suspension' | 'star' | 'star-extra' | 'parallel' | 'final'
  | 'leap' | 'leap-response' | 'leap3-response' | 'two-leaps' | 'repeat3' | 'seg-place' | 'tie' | 'rhythm-change' | 'end' | 'first'
  | 'hidden' | 'perfects' | 'unison' | 'upper-neighbor' | 'tritone-line' | 'repeat' | 'range' | 'cadence-step' | 'same-rhythm' | 'strong-perfect'
  | 'perfects3' | 'weak-form' | 'chromatic-near' | 'hidden-hard'

export const RULES: Record<RuleId, { text: string; ref: string }> = {
  crossing: { text: 'Hai bè chéo nhau (ở biến thể: khoảng cách ở nguyên thể vượt giới hạn của Iv)', ref: 'doi-vi-chuyen-dong-chieu-doc' },
  'dis-both': { text: 'Hai bè cùng đánh nốt mới vào quãng nghịch — chỉ được khi cả hai là nốt trang trí và đi ngược hướng', ref: 'doi-vi-don-gian-hai-be' },
  'dis-strong': { text: 'Quãng nghịch ở phách mạnh phải là nốt lưu: chuẩn bị bằng quãng thuận, giải quyết xuống liền bậc', ref: 'doi-vi-don-gian-hai-be' },
  'dis-weak': { text: 'Quãng nghịch ở phách nhẹ chỉ được là nốt lướt, nốt thêu (trở về đúng nốt cũ), nốt sớm (ngay trước chính nốt ấy ở phách sau) hay nốt thoát, trước và sau là quãng thuận', ref: 'doi-vi-don-gian-hai-be' },
  suspension: { text: 'Nốt lưu sai luật', ref: 'doi-vi-don-gian-hai-be' },
  star: { text: 'Chỗ ✱ phải là quãng nghịch', ref: 'doi-vi-don-gian-hai-be' },
  'star-extra': { text: 'Quãng nghịch ở phách mạnh nằm ngoài các chỗ ✱', ref: 'doi-vi-don-gian-hai-be' },
  parallel: { text: 'Quãng thuận hoàn toàn tiến hành song song (bị cấm)', ref: 'doi-vi-don-gian-hai-be' },
  perfects3: { text: 'Nhiều quãng thuận hoàn toàn liền nhau (từ ba quãng) — giáo trình: "không được phép"', ref: 'doi-vi-don-gian-hai-be' },
  final: { text: 'Quãng thuận hoàn toàn chủ yếu dùng ở chỗ kết', ref: 'doi-vi-don-gian-hai-be' },
  leap: { text: 'Bước cấm: nửa cung cromatic, quãng 7, quãng tăng – giảm, rộng hơn quãng 8', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  'leap-response': { text: 'Sau bước nhảy (kể cả quãng 3) phải có phản hồi: đi ngược hướng', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  'leap3-response': { text: 'Sau bước nhảy quãng 3 phải phản hồi ngược hướng', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  'two-leaps': { text: 'Hai bước nhảy liên tiếp cùng hướng (nên tránh)', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  repeat3: { text: 'Nhắc một nốt ba lần liền', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  'seg-place': { text: 'Trường độ đặt lệch phách (đảo phách)', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  tie: { text: 'Nối nốt sai: không nối nốt đen, không nối nốt ngắn sang nốt dài hơn (trừ trắng sang tròn)', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  'rhythm-change': { text: 'Đổi sang nốt ngắn hơn ở phách mạnh mà không chuẩn bị bằng nốt lưu', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  end: { text: 'Bè đối vị phải kéo dài đến hết bài', ref: 'doi-vi-don-gian-hai-be' },
  first: { text: 'Mở đầu bằng quãng thuận hoàn toàn thì tốt hơn', ref: 'doi-vi-don-gian-hai-be' },
  hidden: { text: 'Vào quãng thuận hoàn toàn bằng cùng hướng (nên hạn chế)', ref: 'doi-vi-don-gian-hai-be' },
  'hidden-hard': { text: 'Cùng hướng vào quãng thuận hoàn toàn ở cặp bè ngoài khi bè trên nhảy, hoặc ở cặp sẽ thành cặp ngoài trong biến thể (bị cấm)', ref: 'doi-am-ba-bon-be' },
  perfects: { text: 'Nhiều quãng thuận hoàn toàn liền nhau (nên tránh)', ref: 'doi-vi-don-gian-hai-be' },
  unison: { text: 'Đồng âm ở giữa bài tạo cảm giác ngưng đọng (nên tránh)', ref: 'doi-vi-don-gian-hai-be' },
  'strong-perfect': { text: 'Quãng thuận hoàn toàn ở phách mạnh giữa bài (nên đặt ở phách nhẹ)', ref: 'doi-vi-don-gian-hai-be' },
  'upper-neighbor': { text: 'Nốt thêu trên — lối nghiêm khắc thường dùng thêu dưới', ref: 'doi-vi-don-gian-hai-be' },
  'tritone-line': { text: 'Đoạn liền bậc mang âm hưởng ba cung (không nên)', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  repeat: { text: 'Nhắc lại một nốt (không nên)', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  range: { text: 'Âm vực bè đối vị quá rộng', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
  'cadence-step': { text: 'Nên vào nốt kết bằng liền bậc', ref: 'doi-vi-don-gian-hai-be' },
  'same-rhythm': { text: 'Hai bè cùng tiết tấu (giảm đối tỉ)', ref: 'doi-vi-don-gian-hai-be' },
  'weak-form': { text: 'Nốt nghịch phách nhẹ khác các thí dụ của giáo trình (ở phách mà không phải nốt lướt, hoặc dài hơn nốt đen mà không phải nốt trắng lướt) — giáo trình không nêu thành luật', ref: 'doi-vi-don-gian-hai-be' },
  'chromatic-near': { text: 'Âm nguyên và âm biến đứng gần nhau — giáo trình: "phải ở xa nhau"', ref: 'giai-dieu-phuc-dieu-nghiem-khac' },
}
/** Soft rules and their cost; every other rule is hard. */
const SOFT: Partial<Record<RuleId, number>> = {
  first: 2, final: 4, 'weak-form': 3, 'chromatic-near': 4, 'two-leaps': 6, hidden: 3, perfects: 2, unison: 6, 'strong-perfect': 2, 'upper-neighbor': 2, 'tritone-line': 8, repeat: 3, range: 4, 'cadence-step': 5, 'same-rhythm': 1,
}
export const isSoft = (r: RuleId) => r in SOFT
/** penalty of one soft fault (ranking of valid answers) */
export const softWeight = (r: RuleId) => SOFT[r] ?? 0

export type Violation = { rule: RuleId; t: number; version: string; detail?: string }
export type Report = { hard: Violation[]; soft: Violation[]; penalty: number }

export const totalOf = (p: Problem) => p.total ?? Math.max(...p.given.map((s) => s.start + s.dur))

/** All the versions (the original first) for a given counterpoint. */
export function versionsOf(p: Problem, cp: Seg[]): Version[] {
  const I = p.givenIs === 'I' ? p.given : cp
  const II = p.givenIs === 'I' ? cp : p.given
  return [
    makeVersion(p.key, I, II, { I: 0, II: 0 }, 'Nguyên thể', 'near'),
    ...p.versions.map((v) => makeVersion(p.key, I, II, v.shift, v.label, v.motion, { ih: v.ih, mirror: v.mirror })),
  ]
}

type Onset = { t: number; up: Note; lo: Note; atkUp: boolean; atkLo: boolean; iv: Interval }

/** Allowed duration at an offset inside the bar (no syncopation: notes start on their own grid). */
export function placeOk(m: Meter, offset: number, dur: number): boolean {
  const B = barQ(m)
  if (offset + dur > B) return false
  if (dur === 1) return true
  if (dur === 2) return offset % 2 === 0
  // a dotted half on a beat (the 3/2 đề uses one on beat 2); in 4/2 not across the half-bar, a stronger beat (nghịch phách)
  if (dur === 3) return offset % 2 === 0 && (B !== 8 || offset + 3 <= 4 || offset >= 4)
  if (dur === 4) return offset % 2 === 0 && (B !== 8 || offset % 4 === 0)
  if (dur === 6) return offset === 0
  if (dur === 8) return offset === 0
  return false
}

/**
 * Check a counterpoint known up to `horizon` (quarters). Rules that need notes after the horizon are skipped,
 * so the solver can call this on partial lines; with `horizon = total` every rule runs.
 * `stopAtHard` returns at the first hard violation (fast pruning).
 * `from` judges only what is reported at or after that time: the search passes the start of the counterpoint's
 * third-last note, since every hard rule reports within that window (the same reach the solver's memo relies on).
 * A complete line is always judged whole, and independently again by verify.ts.
 */
export function check(p: Problem, cp: Seg[], horizon: number, stopAtHard = false, from = 0): Report {
  const total = totalOf(p)
  const H = Math.min(horizon, total)
  const out: Report = { hard: [], soft: [], penalty: 0 }
  const add = (rule: RuleId, t: number, version: string, detail?: string) => {
    const v = { rule, t, version, detail }
    if (isSoft(rule)) {
      out.soft.push(v)
      out.penalty += SOFT[rule]!
    } else out.hard.push(v)
  }
  const done = () => stopAtHard && out.hard.length > 0
  // in an upper pair of three or four voices the perfect fourth is a consonance (tr. 39, 45)
  const cons = (iv: Interval) => consonant(iv) || (!!p.pair?.fourthOk && ((iv.n % 7) + 7) % 7 === 3 && iv.quality === 0)

  /* ----- the counterpoint line itself (same in every version) ----- */
  const cpNotes = notesOf(cp)
  const B = barQ(p.meter)
  const quarterTieOk = (seg: Seg) => {
    const g = notesOf(p.given).find((n) => n.start <= seg.start && seg.start < n.start + n.dur)
    const iv = g && (p.givenIs === 'II' ? interval(seg.p, g.p) : interval(g.p, seg.p))
    return seg.start % B === 0 && !!iv && !cons(iv)
  }
  if (!p.noLine) checkLine(p.meter, cp, H, total, { quarterPrep: p.quarterPrep, quarterTieOk, from }, (r, t, d) => add(r, t, 'Nguyên thể', d))
  if (done()) return out

  /* ----- every version ----- */
  for (const v of versionsOf(p, cp)) {
    const { upper, lower } = upperLower(v)
    const up = notesOf(upper)
    const lo = notesOf(lower)
    const upAt = new Map(up.map((n) => [n.start, n]))
    const loAt = new Map(lo.map((n) => [n.start, n]))
    const times = [...new Set([...up.map((n) => n.start), ...lo.map((n) => n.start)])].filter((t) => t < H).sort((a, b) => a - b)
    const ons: Onset[] = []
    for (const t of times) {
      const u = noteAt(up, t)
      const l = noteAt(lo, t)
      if (!u || !l) continue
      ons.push({ t, up: u, lo: l, atkUp: upAt.has(t), atkLo: loAt.has(t), iv: interval(u.p, l.p) })
    }
    const isNT = isOriginal(v) && !p.inVersion
    // a ✱ where neither voice sounds a new note cannot hold a dissonance
    if (isNT) for (const t of p.stars) if (t < H && t >= from && !ons.some((o) => o.t === t)) add('star', t, v.label, 'không có nốt nào vào ở chỗ ✱')
    const nextOnset = (i: number) => ons[i + 1]

    for (let i = 0; i < ons.length; i++) {
      const o = ons[i]
      if (o.t < from) continue
      if (o.iv.n < 0) add('crossing', o.t, v.label)
      const st = strength(p.meter, o.t)
      if (isNT && p.stars.includes(o.t) && cons(o.iv)) add('star', o.t, v.label)
      if (!cons(o.iv)) {
        if (isNT && p.starsOnly && st === 3 && !p.stars.includes(o.t)) add('star-extra', o.t, v.label)
        const why = dissonanceOk(o, i)
        if (why) add(why.rule, o.t, v.label, why.detail)
      } else if (isPerfect(o.iv)) {
        const last = H >= total && i === ons.length - 1
        if (o.iv.n === 0 && i > 0 && !last) add('unison', o.t, v.label)
        if (st === 3 && i > 0 && !last) add('strong-perfect', o.t, v.label)
      }
      if (i > 0) {
        const a = ons[i - 1]
        const movedU = o.atkUp && o.up.p.midi !== a.up.p.midi
        const movedL = o.atkLo && o.lo.p.midi !== a.lo.p.midi
        const c1 = perfectClass(a.iv)
        const c2 = perfectClass(o.iv)
        const same = Math.sign(o.up.p.step - a.up.p.step) === Math.sign(o.lo.p.step - a.lo.p.step)
        // "song song" = both voices the same way; contrary consecutive perfects fall under "perfects" below
        if (movedU && movedL && c1 && c1 === c2 && same) add('parallel', o.t, v.label, `${a.iv.name} → ${o.iv.name}`)
        else if (movedU && movedL && c2 && same) {
          const topLeap = Math.abs(o.up.p.step - a.up.p.step) >= 2
          add(p.pair?.hiddenHard || (p.pair?.outer && topLeap) ? 'hidden-hard' : 'hidden', o.t, v.label)
        }
        if (c1 && c2) {
          if (i > 1 && perfectClass(ons[i - 2].iv)) add('perfects3', o.t, v.label)
          else add('perfects', o.t, v.label)
        }
      } else if (!isPerfect(o.iv)) add('first', o.t, v.label)
      if (done()) return out
    }
    // the last sound of the piece
    if (H >= total && ons.length) {
      const f = ons[ons.length - 1]
      if (!(isPerfect(f.iv) && f.iv.n % 7 === 0) && !(isPerfect(f.iv) && f.iv.n % 7 === 4)) add('final', f.t, v.label, f.iv.name)
    }
    if (done()) return out

    /** Why a dissonant onset is not allowed, or null when it is (or cannot be judged yet). */
    function dissonanceOk(o: Onset, i: number): { rule: RuleId; detail?: string } | null {
      const st0 = strength(p.meter, o.t)
      if (o.atkUp && o.atkLo) {
        if (st0 === 3) return { rule: 'dis-strong', detail: 'cả hai bè cùng đánh nốt mới' }
        // the book only shows one voice moving; accept when either voice's motion is a lawful ornament
        const mu = melodic(o, i, o.up, true)
        const ml = melodic(o, i, o.lo, false)
        if (mu === 'later' || ml === 'later') return null
        const lawful = mu === 'ok' || ml === 'ok' || mu === 'upper' || ml === 'upper'
        if (!lawful) return { rule: 'dis-weak', detail: `${mu}; ${ml}` }
        // two figures striking a dissonance together (Lamar 1/12): lawful when both are figures moving in contrary motion
        // (Rimsky-Korsakov § 65: double passing notes in thirds / sixths or in contrary motion), not in the same direction
        // (Thí dụ 76: two figures together "miễn là hai nốt ấy thuận với nhau"). Also lawful: a version's passing
        // resolution, where the dissonance before is the suspension resolving through this note.
        if (i > 0 && !cons(ons[i - 1].iv) && !isNT) return null
        const fig = (m: string) => m === 'ok' || m === 'upper'
        const pu = up[up.indexOf(o.up) - 1]
        const pl = lo[lo.indexOf(o.lo) - 1]
        const du = pu ? Math.sign(o.up.p.step - pu.p.step) : 0
        const dl = pl ? Math.sign(o.lo.p.step - pl.p.step) : 0
        if (fig(mu) && fig(ml) && du !== 0 && du === -dl) {
          if (mu === 'upper' || ml === 'upper') add('upper-neighbor', o.t, v.label)
          return null
        }
        return { rule: 'dis-both', detail: 'hai bè cùng hướng vào quãng nghịch (chỉ được khi cả hai là nốt trang trí đi ngược hướng)' }
      }
      const heldIsUp = !o.atkUp
      const held = heldIsUp ? o.up : o.lo
      const moving = heldIsUp ? o.lo : o.up
      const st = strength(p.meter, o.t)
      // 1) suspension: the held note is the dissonance
      const sus = suspension(o, i, held, heldIsUp)
      if (sus === 'ok' || sus === 'later') return null
      // 2) a melodic dissonance in the moving voice, on a weak beat
      if (st === 3) return { rule: 'dis-strong', detail: sus }
      const mel = melodic(o, i, moving, !heldIsUp)
      if (mel === 'ok' || mel === 'later') return null
      if (mel === 'upper') {
        add('upper-neighbor', o.t, v.label)
        return null
      }
      return { rule: 'dis-weak', detail: `${mel}; ${sus}` }
    }

    function suspension(o: Onset, i: number, h: Note, heldIsUp: boolean): 'ok' | 'later' | string {
      if (strength(p.meter, o.t) === 1) return 'nốt lưu chỉ đặt ở phách'
      const prep = o.t - h.start
      const r = h.start + h.dur
      if (prep < 2 && !p.quarterPrep) return 'nốt chuẩn bị không được là nốt đen'
      if (prep < 1) return 'nốt lưu không có nốt chuẩn bị'
      // only "thuận – nghịch – thuận" (Phạm Tú Hương tr. 10): the preparation enters consonant and the sound just before the
      // suspension is consonant; in between, the other voice may pass through weak-beat dissonances, judged on their own
      const enter = ons.find((x) => x.t === h.start)
      if (!enter || !cons(enter.iv)) return 'nốt chuẩn bị phải vang lên bằng quãng thuận (bè kia đang vang)'
      if (i > 0 && !cons(ons[i - 1].iv)) return 'ngay trước nốt lưu phải là quãng thuận (thuận – nghịch – thuận)'
      if (prep < r - o.t) return 'nốt chuẩn bị ngắn hơn nốt lưu'
      // position of the dissonant note (doi-vi-don-gian-hai-be: 1 dưới · 3 trên/dưới · 6 trên · 8 dưới/trên · 10 trên · 13 trên)
      const n = o.iv.n
      const s = n % 7
      if (s === 1 && n === 1 && heldIsUp) return 'quãng 2: nốt nghịch phải ở bè dưới'
      if (s === 6 && !heldIsUp) return `quãng ${n + 1}: nốt nghịch phải ở bè trên`
      if (s === 3 && n >= 10 && !heldIsUp) return `quãng ${n + 1}: nốt nghịch phải ở bè trên`
      if (r >= total) return 'nốt lưu không được giải quyết'
      if (r >= H) return 'later'
      const nx = nextOnset(i)
      if (nx && nx.t < r) return 'bè tự do không được đánh nốt mới trước khi nốt lưu giải quyết'
      const res = ons.find((x) => x.t === r)
      if (!res) return 'không tìm thấy nốt giải quyết'
      const sv = heldIsUp ? up : lo
      const after = heldIsUp ? res.up : res.lo
      const z = sv[sv.indexOf(after) + 1]
      /** The second step of a two-step resolution, or why it fails. */
      const thenAt = (want: number, fail: string): 'ok' | 'later' | string => {
        if (!z) return after.start + after.dur >= Math.min(H, total) ? (after.start + after.dur >= total ? fail : 'later') : fail
        if (z.p.step !== want) return fail
        if (z.start >= H) return z.start >= total ? fail : 'later'
        if (ons.some((x) => x.t > r && x.t < z.start)) return 'bè tự do không được đánh nốt mới trước khi nốt lưu giải quyết'
        const o2 = ons.find((x) => x.t === z.start)
        return o2 && cons(o2.iv) ? 'ok' : fail
      }
      if (after.p.step === h.p.step - 1) {
        if (cons(res.iv)) return 'ok'
        // giải quyết lướt: the resolution falls on a dissonance in this version and passes on by step to a consonance
        // (doi-vi-chuyen-dong-chieu-doc, nguyên tắc 3)
        if (after.dur > 2 || isNT) return 'nốt giải quyết rơi vào quãng nghịch'
        return thenAt(after.p.step - 1, 'nốt giải quyết rơi vào quãng nghịch và không giải quyết lướt được')
      }
      // giải quyết có trang trí: the dissonant note first leaps to a note consonant with the free note, then goes down
      // to the step below it (doi-vi-don-gian-hai-be §3c, cách 2)
      // "nhảy sang một nốt khác" (tr. 13; Thí dụ 31: a third down, then up to the resolution) — a step is not a leap
      if (!cons(res.iv) || after.dur > 1 || Math.abs(after.p.step - h.p.step) < 2) return 'nốt lưu phải giải quyết xuống liền bậc'
      // "tạo quãng thuận với nốt tự do" (tr. 13): the free voice holds its note while the dissonant note leaps
      if (heldIsUp ? res.atkLo : res.atkUp) return 'giải quyết có trang trí: bè tự do phải đứng yên khi nốt nghịch nhảy'
      return thenAt(h.p.step - 1, 'nốt lưu phải giải quyết xuống liền bậc')
    }

    function melodic(o: Onset, i: number, x: Note, xIsUp: boolean): 'ok' | 'later' | 'upper' | string {
      const st = strength(p.meter, o.t)
      const voice = xIsUp ? up : lo
      const k = voice.indexOf(x)
      const a = voice[k - 1]
      const b = voice[k + 1]
      if (i === 0) return 'trước quãng nghịch phải là quãng thuận'
      if (!a || a.start + a.dur !== x.start) return 'nốt nghịch không có nốt đứng trước'
      // a dissonance just before is allowed only when it is the suspension this note resolves by passing on
      const prev = ons[i - 1]
      // giải quyết lướt is allowed in versions only (doi-vi-chuyen-dong-chieu-doc, nguyên tắc 3)
      const passingResolution = !isNT && !cons(prev.iv) && a.start < prev.t && x.p.step === a.p.step - 1
      if (!cons(prev.iv) && !passingResolution) return 'trước quãng nghịch phải là quãng thuận'
      const D = x.p.step - a.p.step
      if (Math.abs(D) !== 1) return 'nốt nghịch phải đến bằng liền bậc'
      const nx = nextOnset(i)
      const xEnd = x.start + x.dur
      if (!b) return xEnd >= total ? 'nốt nghịch ở cuối bài' : xEnd >= H ? 'later' : 'nốt nghịch không có nốt đi tiếp'
      // nothing sounds after it: at the end of the stretch the two voices share, that is final, not "later"
      if (!nx) return H >= total ? 'sau quãng nghịch không còn quãng thuận nào' : 'later'
      if (!cons(nx.iv)) return 'sau quãng nghịch phải là quãng thuận'
      const E = b.p.step - x.p.step
      // Thí dụ 25–28 show passing notes up to a half, the other forms as quarters off the beat; the text sets no rule
      const form = (kind: 'pass' | 'other') => {
        if ((kind === 'other' && (st === 2 || x.dur > 1)) || x.dur > 2) add('weak-form', o.t, v.label)
      }
      const kind = E === D ? 'pass' : E === -D ? (D === -1 ? 'lower' : 'upper') : D === -1 && E === -2 ? 'cambiata' : E === 0 && b.p.midi === x.p.midi ? 'anticipation' : null
      if (!kind) return 'không phải nốt lướt, thêu, sớm hay thoát'
      // a neighbour lies between two soundings of the same note (Thí dụ 26; Rimsky-Korsakov § 68), accidental included
      if ((kind === 'lower' || kind === 'upper') && b.p.midi !== a.p.midi) return 'nốt thêu phải trở về đúng nốt cũ'
      // an anticipation sounds before "nốt thuận ở phách sau" (tr. 11–12, Thí dụ 27): the note it anticipates falls on a beat
      if (kind === 'anticipation' && strength(p.meter, b.start) === 1) return 'nốt sớm phải đứng trước chính nốt ấy ở phách sau'
      form(kind === 'pass' ? 'pass' : 'other')
      return kind === 'upper' ? 'upper' : 'ok'
    }
  }
  // same-rhythm (rhythmic contrast) and the line count once
  const giv = notesOf(p.given)
  for (const n of cpNotes) {
    const g = giv.find((x) => x.start === n.start)
    if (g && g.dur === n.dur && n.start < H && n.start >= from) add('same-rhythm', n.start, 'Nguyên thể')
  }
  return out
}

/**
 * Melodic and rhythmic rules of one line (giai-dieu-phuc-dieu-nghiem-khac): placement, ties, leaps and their answers,
 * repetitions, the tritone outline, range, the end. Used for the counterpoint and for a generated đề.
 */
export function checkLine(
  m: Meter,
  segs: Seg[],
  H: number,
  total: number,
  o: { quarterPrep?: boolean; quarterTieOk?: (s: Seg) => boolean; from?: number },
  emit: (rule: RuleId, t: number, detail?: string) => void,
) {
  const notes = notesOf(segs)
  const B = barQ(m)
  const from = o.from ?? 0
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i]
    if (s.start < from) continue
    if (!placeOk(m, s.start % B, s.dur)) emit('seg-place', s.start)
    if (s.tied) {
      const prev = segs[i - 1]
      const ok = prev && prev.p.midi === s.p.midi && prev.start + prev.dur === s.start && (prev.dur >= 2 || o.quarterPrep) && (prev.dur >= s.dur || (prev.dur === 2 && s.dur === 4))
      if (!ok) emit('tie', s.start)
      // even when the teacher allows it, a tied quarter is only a suspension's preparation: over the bar line, into a dissonance
      else if (prev.dur === 1 && !o.quarterTieOk?.(s)) emit('tie', s.start, 'nốt đen chỉ được nối khi làm nốt chuẩn bị cho nốt lưu ở phách mạnh')
    }
  }
  for (let i = 1; i < notes.length; i++) {
    const a = notes[i - 1]
    const b = notes[i]
    if (b.start < from) continue
    const mo = melodicOk(a.p, b.p)
    if (!mo.ok) emit('leap', b.start, mo.why)
    if (strength(m, b.start) === 3 && b.dur < a.dur) emit('rhythm-change', b.start)
    if (b.p.midi === a.p.midi) {
      emit('repeat', b.start)
      if (i >= 2 && notes[i - 2].p.midi === a.p.midi) emit('repeat3', b.start)
    }
    if (i >= 2) {
      const z = notes[i - 2]
      const leap = a.p.step - z.p.step
      const next = b.p.step - a.p.step
      const answered = next !== 0 && Math.sign(next) === -Math.sign(leap)
      // "Quãng ba … đã được xem là bước nhảy" + "sau bước nhảy phải có phản hồi" (tr. 6)
      if (Math.abs(leap) >= 3 && !answered) emit('leap-response', b.start)
      else if (Math.abs(leap) === 2 && !answered) emit('leap3-response', b.start)
      if (letterOf(z.p) === letterOf(b.p) && z.p.alter !== b.p.alter) emit('chromatic-near', b.start)
      if (Math.abs(leap) >= 2 && Math.abs(next) >= 2 && Math.sign(next) === Math.sign(leap)) emit('two-leaps', b.start)
    }
    if (i >= 3) {
      const w = [notes[i - 3], notes[i - 2], notes[i - 1], b].map((n) => n.p)
      const d = w.slice(1).map((x, k) => x.step - w[k].step)
      if (d.every((x) => x === d[0] && Math.abs(x) === 1)) {
        const hi = d[0] > 0 ? w[3] : w[0]
        const lo = d[0] > 0 ? w[0] : w[3]
        if (hi.midi - lo.midi === 6) emit('tritone-line', b.start)
      }
    }
  }
  if (notes.length) {
    const steps = notes.map((n) => n.p.step)
    if (Math.max(...steps) - Math.min(...steps) > 9) emit('range', 0)
  }
  const cpEnd = segs.length ? segs[segs.length - 1].start + segs[segs.length - 1].dur : 0
  if (H >= total && cpEnd !== total) emit('end', cpEnd)
  if (H >= total && notes.length >= 2) {
    const a = notes[notes.length - 2]
    const b = notes[notes.length - 1]
    if (Math.abs(b.p.step - a.p.step) !== 1) emit('cadence-step', b.start)
  }

}
