import harmonyCover from '../../assets/covers/hoa-am-co-dien.webp'
import theory1Cover from '../../assets/covers/nhac-ly-co-ban-1.webp'
import theory2Cover from '../../assets/covers/nhac-ly-co-ban-2.webp'
import polyphonyCover from '../../assets/covers/phuc-dieu-nghiem-khac.webp'
import fuxCover from '../../assets/covers/doi-am-fux.webp'
import albrechtsbergerCover from '../../assets/covers/albrechtsberger.webp'
import kirnbergerCover from '../../assets/covers/kirnberger.webp'
import formCover from '../../assets/covers/hinh-thuc-am-nhac.webp'
import analysisCover from '../../assets/covers/phan-tich-tac-pham.webp'
import neuhausCover from '../../assets/covers/neuhaus.webp'
import hanslickCover from '../../assets/covers/hanslick.webp'
import schopenhauerCover from '../../assets/covers/schopenhauer.webp'
import allenCover from '../../assets/covers/quan-ly-nghe-si.webp'
import vietnamCover from '../../assets/covers/am-nhac-viet-nam.webp'
import labelCover from '../../assets/covers/co-may-hang-dia.webp'
import borgCover from '../../assets/covers/marketing-diy.webp'
import jazzCover1 from '../../assets/covers/jazz-theory-book-1.webp'
import jazzCover2 from '../../assets/covers/jazz-theory-book-2.webp'
import jazzCover3 from '../../assets/covers/jazz-theory-book-3.webp'
import jazzCover4 from '../../assets/covers/jazz-theory-book-4.webp'
import jazzLicksCover from '../../assets/covers/jazz-licks.webp'
import xuongAmCover from '../../assets/covers/xuong-am-cromatic.webp'
import thanhCaCover from '../../assets/covers/nghien-cuu-thanh-ca-viet-nam.webp'
import type { Book } from './types'

/** The Jazz Theory Book, all thirteen parts in order; the four volumes below are slices of it. */
const JAZZ_PARTS: Book['parts'] = [
  { title: 'Nhập môn jazz', intro: 'Hoà âm jazz khác hoà âm cổ điển ở đâu, chơi bài jazz đầu tiên thế nào, swing là gì, và bức tranh lịch sử các phong cách.', chapters: [
    { slug: 'hoa-am-jazz', focus: 'Lộ trình cả cuốn; so sánh jazz với hoà âm cổ điển.' },
    { slug: 'hoc-piano-jazz', focus: 'Kiến thức tối thiểu; chọn bài đầu tiên; các lớp tập riêng.' },
    { slug: 'swing', focus: 'Móc đơn swing, nhấn phách 2 – 4, cảm giác nhịp.' },
    { slug: 'phong-cach-jazz', focus: 'Từ New Orleans tới jazz hiện đại: mỗi thời kỳ chơi thế nào.' },
  ], exercises: ['Chơi một âm giai Đô trưởng bằng móc đơn swing với máy đếm nhịp ở phách 2 và 4.', 'Nghe một bản thu của mỗi phong cách trong bài phong cách jazz; ghi một câu mô tả cách piano chơi.'] },
  { title: 'Blues', intro: 'Hình thức 12 ô và âm giai blues: giọng nói gốc của jazz, nơi hợp âm 7 át đóng vai chủ.', chapters: [
    { slug: 'blues-12-nhip', focus: 'Hình thức 12 ô, các biến thể, blues jazz.' },
    { slug: 'am-giai-blues', focus: 'Âm giai blues thứ – trưởng, nốt blue.' },
  ], exercises: ['Chơi blues 12 ô ở Fa: tay trái hợp âm 7, tay phải âm giai blues, hai chorus.', 'Chuyển cùng bài sang Si giáng và Đô.'] },
  { title: 'Hợp âm jazz', intro: 'Đọc và dựng mọi ký hiệu hợp âm trên lead sheet: hợp âm 7, mở rộng, 6 – add – sus, gạch chéo, hợp âm chồng.', chapters: [
    { slug: 'ky-hieu-hop-am', focus: 'Cách ghi hợp âm trên lead sheet.' },
    { slug: 'hop-am-mo-rong', focus: 'Nốt 9, 11, 13 và nốt căng biến hoá.' },
    { slug: 'hop-am-6-va-add', focus: 'Hợp âm 6, add, sus.' },
    { slug: 'hop-am-gach-cheo', focus: 'Hợp âm gạch chéo, đọc như hợp âm gì.' },
    { slug: 'slash-chord-tren-mot-not-bass', focus: 'Mười hai hợp âm ba trưởng trên một nốt bass và âm giai của từng cái.' },
    { slug: 'hop-am-chong', focus: 'Hợp âm chồng (polychord).' },
  ], exercises: ['Viết và chơi Cmaj9, Dm11, G13, G7♭9, C6/9, Fsus4 ở hai giọng khác.', 'Đọc lead sheet một bài chuẩn: gọi tên từng nốt của mỗi hợp âm.'] },
  { title: 'Kết và tiến trình', intro: 'ii – V – I là đơn vị cơ bản của hoà âm jazz; turnaround, line cliché và cách đọc cả một tiến trình.', chapters: [
    { slug: 'ii-v-i', focus: 'ii – V – I trưởng và thứ; nốt dẫn hướng.' },
    { slug: 'turnaround-jazz', focus: 'Turnaround và turnaround Tadd Dameron.' },
    { slug: 'line-cliche', focus: 'Đường bè liền bậc trên một hợp âm đứng yên.' },
    { slug: 'vong-hop-am', focus: 'Các vòng hợp âm thường gặp.' },
    { slug: 'phan-tich-tien-trinh-jazz', focus: 'Đọc tiến trình theo giọng tạm và chuỗi ii – V.' },
  ], exercises: ['Chơi ii – V – I trưởng và thứ ở cả 12 giọng theo vòng quãng 5.', 'Phân tích "Autumn Leaves": đánh dấu mọi cặp ii – V và giọng tạm của chúng.'] },
  { title: 'Hợp âm và âm giai', intro: 'Mỗi hợp âm ứng với một âm giai: điệu thức, thứ giai điệu, hợp âm át biến hoá, sus, bebop, đối xứng, ngũ cung, hoà thanh — và cách tập âm giai cho thành nhạc.', chapters: [
    { slug: 'he-thong-hop-am-am-giai', focus: 'Nguyên lý hợp âm – âm giai.' },
    { slug: 'dieu-thuc-thu-giai-dieu', focus: 'Các điệu thức của thứ giai điệu.' },
    { slug: 'hop-am-at-bien-hoa', focus: 'Hợp âm át biến hoá và âm giai altered.' },
    { slug: 'hop-am-sus-jazz', focus: 'Hợp âm sus, sus♭9: một ii – V gói trong một hợp âm.' },
    { slug: 'am-giai-bebop', focus: 'Thêm nốt lướt để nốt hợp âm rơi đúng phách.' },
    { slug: 'am-giai-doi-xung-jazz', focus: 'Âm giai giảm, toàn cung, tăng.' },
    { slug: 'am-giai-bat-cung', focus: 'Âm giai bát cung trong jazz.' },
    { slug: 'luyen-am-giai-jazz', focus: 'Đổi chiều trên mọi nốt, chia nhóm: âm giai thành bể nốt.' },
    { slug: 'ngu-cung-trong-jazz', focus: 'Ngũ cung I, IV, V trên ii – V – I; ngũ cung II, IV, tritone; In-sen.' },
    { slug: 'am-giai-hoa-thanh-va-am-giai-bon-not', focus: 'Thứ và trưởng hoà thanh; âm giai bốn nốt thứ sáu.' },
  ], exercises: ['Với mỗi hợp âm của ii – V – I ở Đô, chơi âm giai tương ứng lên xuống hai quãng tám.', 'Trên G7alt, chơi âm giai altered rồi âm giai giảm nửa cung – cung; nghe sự khác nhau.'] },
  { title: 'Xếp hợp âm và thế bấm', intro: 'Từ thế bấm 3 nốt tới thế bấm của các bậc thầy: shell, không gốc, mở, drop 2, So What, khối, upper structure, quãng 4, âm cụm — và cách chọn, ghép chúng cho cả một bài.', chapters: [
    { slug: 'the-bam-ba-not', focus: 'Thế bấm 3 nốt và 4 nốt.' },
    { slug: 'xep-hop-am', focus: 'Shell, không gốc, drop 2.' },
    { slug: 'the-bam-mo', focus: 'Thế bấm mở hai tay; hai cách chia.' },
    { slug: 'quy-tac-xep-hop-am-jazz', focus: 'Quy tắc chung để tự xếp một thế bấm.' },
    { slug: 'the-bam-bac-thay-jazz', focus: 'Thế bấm Powell, Monk, Hancock.' },
    { slug: 'hop-am-so-what-barron', focus: 'So What, Barron, quãng 4 sáu nốt.' },
    { slug: 'hop-am-khoi', focus: 'Four way close, locked hands, drop 2.' },
    { slug: 'upper-structure', focus: 'Hợp âm ba đặt trên một tritone.' },
    { slug: 'hoa-am-quang-bon', focus: 'Hoà âm quãng 4.' },
    { slug: 'am-cum', focus: 'Âm cụm (hoà âm quãng 2).' },
    { slug: 'ket-hop-the-bam', focus: 'Chọn thế bấm theo nốt giai điệu, nối mượt.' },
    { slug: 'chon-the-bam-jazz', focus: 'Thế bấm theo từng phong cách.' },
  ], exercises: ['Chơi ii – V – I ở Đô bằng năm loại thế bấm: shell, không gốc A/B, drop 2, So What, upper structure.', 'Xếp thế bấm cho 8 ô đầu một bài chuẩn sao cho nốt giai điệu luôn ở trên cùng.'] },
  { title: 'Tay trái và đệm', intro: 'Bass đi, stride, comping, đệm cho ca sĩ, chơi trong jam session — và nhịp bossa nova.', chapters: [
    { slug: 'bass-di-jazz', focus: 'Đường bass đi bốn phách.' },
    { slug: 'stride-piano', focus: 'Tay trái stride.' },
    { slug: 'dem-jazz', focus: 'Comping: tiết tấu và thế bấm.' },
    { slug: 'dem-cho-ca-si', focus: 'Đệm cho giọng hát: hoà âm, nhịp, dạo đầu, kết.' },
    { slug: 'jam-session', focus: 'Quy ước và bài thường gặp ở jam session.' },
    { slug: 'dem-bossa-nova', focus: 'Tay trái và nhịp bossa nova.' },
    { slug: 'clave-va-latin-jazz', focus: 'Clave 3 – 2 và 2 – 3, montuno, tumbao.' },
  ], exercises: ['Chơi bass đi một chorus blues ở Fa, tay phải comping thưa.', 'Đệm "Blue Bossa" với tay trái bossa nova và thế bấm không gốc.'] },
  { title: 'Thay thế và tái hoà âm', intro: 'Thay một hợp âm, chèn hợp âm lướt, tái hoà âm cả bài — kể cả gospel, đổi nhịp, đổi thể loại và constant structures.', chapters: [
    { slug: 'thay-the-hop-am', focus: 'Các phép thay thế hợp âm.' },
    { slug: 'thay-the-tritone', focus: 'Thay thế tritone, backdoor.' },
    { slug: 'hop-am-luot-jazz', focus: 'Hợp âm lướt cromatic, giảm, song song.' },
    { slug: 'tai-hoa-am', focus: 'Quy trình tái hoà âm một bài.' },
    { slug: 'tai-hoa-am-nang-cao', focus: 'Đối hướng, song song, đường bass, hợp âm trên mọi nốt bass, pedal.' },
    { slug: 'ket-lua-va-tiep-can-hop-am', focus: 'Kết lừa, tiếp cận cromatic, hợp âm giảm bốn hướng.' },
    { slug: 'tai-hoa-am-gospel', focus: 'Tái hoà âm gospel "Amazing Grace".' },
    { slug: 'doi-nhip-the-loai-jazz', focus: 'Đổi nhịp, đổi thể loại, chơi tự do thời gian.' },
    { slug: 'constant-structures', focus: 'Chuỗi hợp âm cùng loại, gốc không theo chức năng.' },
  ], exercises: ['Tái hoà âm 8 ô đầu "Fly Me to the Moon" bằng ít nhất ba phép thay thế khác nhau.', 'Chơi một bài pop quen thuộc theo kiểu gospel, rồi theo kiểu bossa nova.'] },
  { title: 'Hình thức và tiến trình chuẩn', intro: 'Ca khúc 32 ô AABA, rhythm changes và vòng Coltrane — ba khung mọi người chơi jazz phải thuộc — cùng cách đọc lead sheet, thuộc bài, và những phần thêm của một bài: head, dạo đầu, đoạn kết.', chapters: [
    { slug: 'hinh-thuc-ca-khuc-32', focus: 'Hình thức AABA và ABAC.' },
    { slug: 'doc-lead-sheet-va-thuoc-bai', focus: 'Soát ký hiệu hợp âm; thuộc hình thức, giai điệu, hợp âm.' },
    { slug: 'rhythm-changes', focus: 'Tiến trình "I Got Rhythm" và các biến thể.' },
    { slug: 'head-dao-dau-va-ket', focus: 'Head (contrafact), dạo đầu, đoạn chuyển, đoạn kết, shout chorus.' },
    { slug: 'vong-coltrane', focus: 'Vòng Coltrane: đổi giọng theo quãng 3 trưởng.' },
    { slug: 'phan-tich-giant-steps', focus: 'Phân tích hoà âm "Giant Steps".' },
  ], exercises: ['Chơi rhythm changes ở Si giáng: phần A bằng thế bấm không gốc, phần B (bridge) bằng shell.', 'Chơi vòng Coltrane chậm qua ba chủ âm B – G – E♭.'] },
  { title: 'Ngẫu hứng — nền tảng', intro: 'Ngẫu hứng là sáng tác tại chỗ trên hoà âm: nốt dẫn hướng, trang trí giai điệu, nốt tiếp cận, nốt tránh.', chapters: [
    { slug: 'ngau-hung-jazz', focus: 'Tổng quan ngẫu hứng jazz.' },
    { slug: 'not-dan-huong', focus: 'Nốt 3 và 7 nối các hợp âm.' },
    { slug: 'trang-tri-giai-dieu-jazz', focus: 'Ngẫu hứng từ chính giai điệu.' },
    { slug: 'not-tiep-can-jazz', focus: 'Nốt tiếp cận và bao vây.' },
    { slug: 'not-tranh-va-quang-nghich', focus: 'Nốt tránh; quãng thuận – nghịch.' },
  ], exercises: ['Chơi một đường nốt dẫn hướng (3 – 7) qua cả "Autumn Leaves", mỗi hợp âm một nốt.', 'Trang trí giai điệu một bài chuẩn: giữ nguyên nốt chính, thêm nốt tiếp cận.'] },
  { title: 'Ngẫu hứng — phương pháp', intro: 'Dọc và ngang, tiết tấu và câu nhạc, lick và trích dẫn, mẫu lặp chu kỳ, chơi ngoài giọng.', chapters: [
    { slug: 'ngau-hung-doc-ngang', focus: 'Ngẫu hứng theo hợp âm và theo giọng.' },
    { slug: 'tu-am-giai-den-am-nhac', focus: 'Mô tiến, bài tập âm giai liên tục, hợp âm ba, nốt chung.' },
    { slug: 'tiet-tau-ngau-hung-jazz', focus: 'Tiết tấu, câu nhạc, dịch chuyển.' },
    { slug: 'lick-va-trich-dan', focus: 'Học lick; câu sáo; trích dẫn.' },
    { slug: 'mau-lap-chu-ky', focus: 'Lặp câu và dịch theo quãng cố định.' },
    { slug: 'choi-ngoai-jazz', focus: 'Side-slipping và chơi ngoài giọng.' },
  ], exercises: ['Học một lick ii – V – I và chơi nó ở 12 giọng.', 'Solo hai chorus blues chỉ dùng một motif, mỗi lần đổi một yếu tố.'] },
  { title: 'Ngẫu hứng nâng cao và bài solo', intro: 'Superimposition, sheets of sound, triad pairs, ngẫu hứng bằng hợp âm — rồi ghép tất cả thành một bài solo có kiến trúc.', chapters: [
    { slug: 'superimposition-jazz', focus: 'Chồng một tiến trình khác lên tiến trình đang có.' },
    { slug: 'sheets-of-sound', focus: 'Lối Coltrane: hợp âm dày đặc ở tốc độ cao.' },
    { slug: 'triad-pairs', focus: 'Hai hợp âm ba không chung nốt.' },
    { slug: 'ngau-hung-hop-am', focus: 'Ngẫu hứng bằng hợp âm, block chords.' },
    { slug: 'xay-dung-bai-solo', focus: 'Kiến trúc một bài solo.' },
    { slug: 'phan-tich-solo-jazz', focus: 'Phân tích năm solo "Straight, No Chaser".' },
    { slug: 'meo-ngau-hung-jazz', focus: 'Bài luyện và lời khuyên thực hành.' },
  ], exercises: ['Chép (transcribe) tám ô của một solo trong "Straight, No Chaser" và chơi theo bản thu.', 'Ghi âm một solo ba chorus; nghe lại và đánh dấu chỗ lên cao trào.'] },
  { title: 'Sáng tác và jazz hiện đại', intro: 'Viết bài jazz của riêng mình; jazz điệu thức, post-bop và free jazz.', chapters: [
    { slug: 'sang-tac-jazz', focus: 'Sáng tác là ngẫu hứng không có tính tức thời.' },
    { slug: 'jazz-dieu-thuc', focus: 'Jazz điệu thức: So What, thế bấm quãng 4.' },
    { slug: 'hoa-am-dieu-thuc', focus: 'Hoà âm điệu thức.' },
    { slug: 'post-bop-free-jazz', focus: 'Post-bop và free jazz.' },
    { slug: 'nhung-ngo-nhan-trong-ly-thuyet-jazz', focus: 'Bốn ngộ nhận, giới hạn của lý thuyết, nốt sai, phê bình.' },
  ], exercises: ['Viết một bài 32 ô AABA của riêng bạn, có ít nhất hai cặp ii – V và một phép thay thế.', 'Ngẫu hứng trên một vamp Dorian Rê (như "So What") bằng thế bấm quãng 4.'] },
]

/**
 * The single Jazz Theory Book (id `jazz-theory-book`) became four volumes. Saved positions, bookmarks, notes
 * and links under the old id move to the volume holding that item; anything else goes to volume 1.
 */
export const OLD_JAZZ_ID = 'jazz-theory-book'
export function jazzVolumeOf(key?: string) {
  const ends = [4, 7, 9, 13]
  const at = JAZZ_PARTS.findIndex((p) => p.chapters.some((c) => c.slug === key))
  return `jazz-theory-book-${at < 0 ? 1 : ends.findIndex((e) => at < e) + 1}`
}
/** Moves per-book lists (notes, bookmarks) saved under the old id to their volumes. */
export function splitOldJazz<T extends { key: string }>(rec: Record<string, T[]>): Record<string, T[]> {
  const old = rec[OLD_JAZZ_ID]
  if (!Array.isArray(old)) return rec
  const out = { ...rec }
  delete out[OLD_JAZZ_ID]
  for (const x of old) (out[jazzVolumeOf(x?.key)] ??= []).push(x)
  return out
}

const jazzPreface = (n: number, scope: string) => `
**The Jazz Theory Book** do **Lamar soạn trọn vẹn — 100%**: hệ thống lý thuyết, trình tự bài, cách giải thích, ví dụ, bảng, bài luyện và câu hỏi ôn tập đều là của Lamar. Đây là giáo trình jazz Lamar dùng để dạy, đóng thành **bốn tập** để người học đi trọn từ những ô swing đầu tiên tới một bài solo hoàn chỉnh. Đây là **Tập ${n}**: ${scope}

## Bốn tập của bộ sách
1. **Nền tảng** — nhập môn, swing, blues, hợp âm jazz, ii – V – I và các tiến trình.
2. **Hoà âm và thế bấm** — hệ thống hợp âm – âm giai, xếp hợp âm và thế bấm, tay trái và đệm.
3. **Tái hoà âm và hình thức** — thay thế, tái hoà âm, ca khúc 32 ô, rhythm changes, vòng Coltrane.
4. **Ngẫu hứng và sáng tác** — ngẫu hứng từ nền tảng đến nâng cao, bài solo, sáng tác, jazz hiện đại.

## Tinh thần của sách
Jazz là **một ngôn ngữ**, và bộ sách dạy nó như dạy một ngôn ngữ: trước hết là cảm giác nhịp (swing) và giọng nói gốc (blues); rồi đến "từ vựng" (hợp âm, âm giai), "ngữ pháp" (ii – V – I, tiến trình, hình thức); rồi cách "phát âm" trên đàn (thế bấm, tay trái, đệm); cuối cùng là **nói tự do** — thay thế, tái hoà âm, ngẫu hứng và sáng tác. Mỗi khái niệm đều phải được **nghe**, **chơi ở cả 12 giọng** và **tìm lại trong bản thu thật**.

Bộ sách được bổ sung sau khi đọc *The Jazz Theory Book* của Mark Levine (Sher Music, 1995): những chương ngũ cung, luyện âm giai, slash chord, hợp âm sus, âm giai hoà thanh, tái hoà âm nâng cao, latin jazz, lead sheet, head và những ngộ nhận trong lý thuyết jazz đọc theo các chủ đề của Levine, viết bằng lời của bộ sách, ví dụ nhạc do Lamar soạn và khắc lại; Levine được ghi ở tài liệu tham khảo của từng chương.

## Cách đọc
1. Đọc các tập theo thứ tự; trong mỗi tập, mỗi phần dùng kiến thức của các phần trước.
2. Mỗi bài: đọc, **chơi mọi ví dụ trên đàn**, rồi chuyển sang ít nhất ba giọng khác.
3. Chọn một bài chuẩn (gợi ý "Autumn Leaves" hoặc "Fly Me to the Moon") và mang nó theo suốt bộ sách: mỗi phần, áp kiến thức mới vào chính bài đó.
4. Nghe thật nhiều. Tên nghệ sĩ và bản thu nhắc trong bài là bài tập nghe bắt buộc.
`

/**
 * Nhạc lý cơ bản, hai quyển. Mỗi chương là một bài sẵn có của thư viện (giữ nguyên slug), xếp lại theo
 * thứ tự học; phần mở đầu, lời dẫn từng phần và bài tập cuối phần được viết riêng cho sách.
 * Quyển 1 ứng với nhạc lý khoảng ABRSM Grade 1 – 3, Quyển 2 với Grade 4 – 5 và các nền tảng hoà âm, hình thức.
 * Hoà Âm Cổ Điển theo thứ tự chủ đề của sách bốn tác giả (trường phái Nga – Xô viết).
 * Phức Điệu Nghiêm Khắc theo hệ thống Taneyev và giáo trình Nhạc viện Hà Nội (Phạm Tú Hương, 1991).
 */
export const BOOKS: Book[] = [
  {
    id: 'nhac-ly-co-ban-1',
    title: 'Nhạc Lý Cơ Bản',
    volume: 'Quyển 1',
    subtitle: 'Âm thanh, ký hiệu, trường độ, quãng, âm giai và hợp âm ba — đọc và hiểu được bản nhạc.',
    author: 'Lamar',
    audience: 'Người mới học · mọi lứa tuổi',
    hue: 70,
    glyph: '𝄞',
    coverImage: theory1Cover,
    preface: `
Cuốn sách này dành cho người **bắt đầu học nhạc lý**: học sinh piano, người lớn tự học, giáo viên cần một trình tự dạy. Mục tiêu là sau khi đọc xong, người học **đọc được bản nhạc**, hiểu nốt nào, dài bao lâu, thuộc giọng gì, hợp âm nào đang vang lên.

## Cấu trúc sách
Mỗi bài trong sách là một bài của thư viện Lý thuyết, được **xếp lại theo thứ tự học** — từ âm thanh và ký hiệu, đến trường độ, quãng, âm giai, rồi hợp âm và ký hiệu diễn tấu. Đường dẫn của từng bài giữ nguyên như trong thư viện. Lời dẫn mỗi phần, phần "Mục tiêu bài học" ở đầu bài và bài tập cuối phần được viết riêng cho sách.

Trình tự bám theo chương trình nhạc lý phổ biến (ABRSM Grade 1 – 3), đối chiếu ở bài [[chuong-trinh-nhac-ly-abrsm]]; ai học theo lộ trình piano của thư viện có thể đọc song song với giáo trình ở mục Giáo trình.

## Cách đọc
1. Đọc theo thứ tự. Mỗi phần dựa trên phần trước.
2. Mỗi bài đọc **hai lần**: lần đầu đọc lướt phần "Mục tiêu bài học" và các tiêu đề, lần sau đọc kỹ và **chơi thử trên đàn** mọi ví dụ.
3. Làm bài tập ôn tập cuối phần trước khi sang phần mới. Đánh dấu "đã học xong" ở cuối bài để theo dõi tiến độ; câu hỏi ôn tập cuối bài có đáp án ở cuối sách.
4. Chữ gạch chân là liên kết; nếu có ghi "(Bài n)" thì bài đó nằm trong sách và mở ngay trong sách, còn lại mở ở thư viện.

## Về nguồn
Các bài trong thư viện đều ghi nguồn ở cuối; chỗ nào nguồn chưa đối chiếu hoặc mâu thuẫn được ghi ngay trong bài. Sách giữ nguyên cách làm đó.

Quyển 2 tiếp tục với nhịp nâng cao, điệu thức, hợp âm bảy và chức năng hoà âm, giai điệu và hình thức.
`,
    parts: [
      {
        title: 'Âm thanh và ký hiệu',
        intro: 'Âm nhạc là âm thanh có tổ chức. Phần này đi từ cao độ — đặc tính đầu tiên của một âm — đến cách ghi nó lên giấy: nốt, khuông, khoá, bàn phím, tên nốt và dấu hoá. Đây là "bảng chữ cái" của mọi phần sau.',
        chapters: [
          { slug: 'nhac-ly-co-ban', focus: 'Đọc như bản đồ của cả sách: các mảng của nhạc lý và thứ tự học.' },
          { slug: 'cao-do', focus: 'Cao độ là gì; vì sao một nốt "cao" hay "thấp".' },
          { slug: 'not-nhac', focus: 'Hình nốt, tên nốt, Đô giữa (C4).' },
          { slug: 'khuong-nhac', focus: '5 dòng 4 khe, dòng kẻ phụ, vạch nhịp.' },
          { slug: 'khoa-nhac', focus: 'Ba loại khoá và vì sao cần nhiều khoá.' },
          { slug: 'khoa-sol', focus: 'Thuộc các nốt trên dòng và khe khoá Sol.' },
          { slug: 'khoa-fa', focus: 'Thuộc các nốt khoá Fa; vị trí Đô giữa.' },
          { slug: 'khoa-do', focus: 'Đọc để nhận ra; chưa cần đọc nhanh.' },
          { slug: 'ban-phim', focus: 'Tìm mọi nốt trên đàn nhờ nhóm 2 và 3 phím đen.' },
          { slug: 'ten-not-va-he-thong-xuong-am', focus: 'Tên Đô – Rê – Mi và C – D – E; Đô cố định và Đô di động.' },
          { slug: 'ky-hieu-cao-do-c4-helmholtz-midi', focus: 'Đọc ký hiệu C4, c′ và số MIDI.' },
          { slug: 'cung-nua-cung', focus: 'Cung và nửa cung trên bàn phím.' },
          { slug: 'dau-hoa', focus: 'Thăng, giáng, bình; phạm vi tác dụng trong ô nhịp.' },
        ],
        exercises: [
          'Viết tên 20 nốt ngẫu nhiên trên khoá Sol và 20 nốt trên khoá Fa, bấm giờ; lặp lại mỗi ngày đến khi dưới 1 giây mỗi nốt.',
          'Trên bàn phím, chơi mọi nốt Đô từ trầm lên cao và gọi tên theo ký hiệu C1 … C8.',
          'Chỉ ra 5 cặp nửa cung tự nhiên (không cần phím đen) trên bàn phím.',
          'Viết một nốt rồi thêm dấu thăng, giáng, bình; chơi và gọi tên cả ba.',
        ],
      },
      {
        title: 'Trường độ và nhịp',
        intro: 'Nếu cao độ cho biết "nốt nào", trường độ cho biết "bao lâu". Phần này dạy các hình nốt và dấu lặng, chấm dôi và dấu nối, số chỉ nhịp, cách ghép đuôi nốt, nhịp độ, liên ba và đảo phách — đủ để đọc tiết tấu của phần lớn bản nhạc cho người mới.',
        chapters: [
          { slug: 'tiet-tau', focus: 'Phân biệt phách, nhịp và tiết tấu.' },
          { slug: 'truong-do', focus: 'Quan hệ gấp đôi giữa các hình nốt.' },
          { slug: 'dau-lang', focus: 'Mỗi hình nốt có dấu lặng tương ứng.' },
          { slug: 'cham-doi-dau-noi', focus: 'Chấm dôi cộng thêm một nửa; dấu nối nối hai nốt cùng cao độ.' },
          { slug: 'so-chi-nhip', focus: 'Nhịp đơn 2/4, 3/4, 4/4 và nhịp kép 6/8.' },
          { slug: 'cam-nhan-phach', focus: 'Đếm to và vận động theo phách.' },
          { slug: 'quy-tac-ghep-duoi-va-chia-nhom-not', focus: 'Ghép đuôi để lộ ra phách.' },
          { slug: 'vach-nhip-va-trinh-bay-ban-nhac', focus: 'Đọc vạch kép, vạch kết, ô lấy đà.' },
          { slug: 'nhip-do', focus: 'Thuật ngữ nhịp độ và số metronome.' },
          { slug: 'lien-ba', focus: 'Ba nốt trong thời gian của hai.' },
          { slug: 'dao-phach', focus: 'Nhận ra trọng âm rơi vào phách yếu.' },
        ],
        exercises: [
          'Vỗ và đếm to 8 ô nhịp 4/4 có nốt trắng chấm dôi, nốt đen, móc đơn và dấu lặng.',
          'Viết lại một đoạn ghép đuôi sai thành đúng theo phách (nhịp 4/4 và 6/8).',
          'Chơi một âm giai với máy nhịp ở 60, rồi đổi sang liên ba móc đơn.',
          'Nghe một bài nhạc pop, gõ phách và chỉ ra chỗ có đảo phách.',
        ],
      },
      {
        title: 'Quãng',
        intro: 'Quãng là khoảng cách giữa hai nốt — đơn vị đo của giai điệu và hoà âm. Phần này dạy gọi tên quãng theo số và tính chất, đảo quãng, thuận và nghịch âm, và những quãng "trùng âm" viết khác nhau mà nghe như nhau.',
        chapters: [
          { slug: 'quang', focus: 'Đếm số, rồi xác định tính chất (đúng, trưởng, thứ, tăng, giảm).' },
          { slug: 'quang-dao', focus: 'Quy tắc 9 và đổi tính chất khi đảo.' },
          { slug: 'thuan-nghich', focus: 'Nghe sự khác nhau giữa thuận và nghịch.' },
          { slug: 'trung-am', focus: 'Cùng phím, khác tên: vì sao tên nốt quan trọng.' },
          { slug: 'ky-hieu-quang-tam', focus: 'Ký hiệu 8va, 8vb, 15ma.' },
        ],
        exercises: [
          'Gọi tên 20 quãng viết sẵn (cả số và tính chất); kiểm tra bằng cách đếm nửa cung.',
          'Viết quãng đảo của mỗi quãng trên.',
          'Hát hoặc chơi các quãng 2, 3, 4, 5, 8 từ nốt Đô và gắn mỗi quãng với một câu hát quen.',
        ],
      },
      {
        title: 'Âm giai và giọng',
        intro: 'Âm giai là "vật liệu" của một bản nhạc; giọng là trung tâm mà mọi nốt hướng về. Phần này dạy âm giai trưởng và thứ, tên các bậc, hoá biểu, vòng quãng 5, giọng song song, ngũ cung và cromatic, và cách xác định giọng của một bản nhạc.',
        chapters: [
          { slug: 'am-giai', focus: 'Âm giai là gì; vì sao có nhiều loại.' },
          { slug: 'am-giai-truong', focus: 'Công thức cung – nửa cung của trưởng.' },
          { slug: 'am-giai-thu', focus: 'Ba dạng thứ: tự nhiên, hoà âm, giai điệu.' },
          { slug: 'bac-am-giai', focus: 'Tên và vai trò của các bậc (chủ, át, hạ át, âm dẫn).' },
          { slug: 'hoa-bieu', focus: 'Thứ tự dấu thăng và giáng; đọc nhanh hoá biểu.' },
          { slug: 'vong-quang-nam', focus: 'Thuộc vòng quãng 5 theo cả hai chiều.' },
          { slug: 'giong-song-song', focus: 'Mỗi giọng trưởng có một giọng thứ cùng hoá biểu.' },
          { slug: 'am-giai-ngu-cung', focus: 'Năm nốt không có nửa cung; gần với dân ca Việt.' },
          { slug: 'am-giai-cromatic', focus: 'Mười hai nửa cung và cách viết đi lên, đi xuống.' },
          { slug: 'xac-dinh-giong-cua-ban-nhac', focus: 'Ba bước: hoá biểu, nốt đầu – nốt cuối, dấu hoá bất thường.' },
        ],
        exercises: [
          'Viết các âm giai trưởng đến 3 dấu thăng và 3 dấu giáng, có hoá biểu và không hoá biểu.',
          'Viết La thứ, Mi thứ, Rê thứ ở cả ba dạng.',
          'Vẽ vòng quãng 5 từ trí nhớ, ghi giọng song song bên trong.',
          'Chọn 3 bài trong mục Phân tích tác phẩm, xác định giọng trước khi đọc bài phân tích, rồi kiểm tra.',
        ],
      },
      {
        title: 'Hợp âm ba, kết và ký hiệu diễn tấu',
        intro: 'Phần cuối của Quyển 1 ghép các nốt thành hợp âm, giới thiệu các loại kết — "dấu câu" của âm nhạc — và những ký hiệu cho biết chơi thế nào: cường độ, cách diễn tấu, dấu nhắc lại, dấu luyến, hoa mỹ, thuật ngữ. Bài cuối là bài ôn theo chương trình nhạc lý cấp 1 – 2.',
        chapters: [
          { slug: 'hop-am-ba', focus: 'Bốn loại hợp âm ba; dựng hợp âm trên mọi bậc.' },
          { slug: 'the-dao-hop-am', focus: 'Thế gốc, đảo 1, đảo 2 và ký hiệu.' },
          { slug: 'ky-hieu-hop-am', focus: 'Đọc ký hiệu chữ (C, Am), hợp âm sus và ký hiệu gạch chéo (G/B).' },
          { slug: 'cau-ket', focus: 'Các loại kết, kết với I6/4 và các kết đặc biệt.' },
          { slug: 'cuong-do', focus: 'Từ pp đến ff; crescendo, diminuendo.' },
          { slug: 'cach-dien-tau', focus: 'Legato, staccato, tenuto, accent.' },
          { slug: 'dau-luyen-dau-noi-va-dau-cau', focus: 'Phân biệt dấu luyến, dấu nối, dấu câu.' },
          { slug: 'dau-nhac-lai', focus: 'Đọc đúng đường đi của D.C., D.S., coda.' },
          { slug: 'ky-hieu-hoa-my', focus: 'Các ký hiệu hoa mỹ; láy rền bắt đầu từ nốt nào tuỳ phong cách.' },
          { slug: 'thuat-ngu', focus: 'Các thuật ngữ Ý hay gặp nhất.' },
          { slug: 'nhac-ly-cap-1-2', focus: 'Ôn toàn bộ Quyển 1 theo chương trình nhạc lý cấp 1 – 2.' },
        ],
        exercises: [
          'Dựng hợp âm ba trên 7 bậc của Đô trưởng và La thứ hoà âm; ghi loại từng hợp âm.',
          'Viết bốn loại kết ở Sol trưởng; chơi và nghe sự khác nhau.',
          'Lấy một bản nhạc đang tập, đánh dấu mọi ký hiệu diễn tấu và giải thích từng cái.',
          'Làm một đề nhạc lý cấp 1 hoặc 2 (ABRSM hoặc trường nhạc) trong 90 phút.',
        ],
      },
    ],
  },
  {
    id: 'nhac-ly-co-ban-2',
    title: 'Nhạc Lý Cơ Bản',
    volume: 'Quyển 2',
    subtitle: 'Nhịp nâng cao, điệu thức, hợp âm bảy, chức năng hoà âm, chuyển giọng, giai điệu và hình thức.',
    author: 'Lamar',
    audience: 'Đã học xong Quyển 1',
    hue: 32,
    glyph: '𝄢',
    coverImage: theory2Cover,
    preface: `
Quyển 2 dành cho người đã nắm Quyển 1: đọc được nốt, nhịp, quãng, âm giai và hợp âm ba. Ở đây nhạc lý chuyển từ **ký hiệu** sang **cấu trúc**: vì sao các hợp âm nối với nhau như vậy, một giai điệu được xây thế nào, một bản nhạc chia thành những phần nào.

## Cấu trúc sách
Như Quyển 1, mỗi bài trong sách là một bài của thư viện Lý thuyết, giữ nguyên đường dẫn, được xếp lại theo thứ tự học. Lời dẫn mỗi phần, phần "Mục tiêu bài học" và bài tập cuối phần được viết riêng cho sách. Trình tự bám theo chương trình nhạc lý cấp 3 – 5 (xem [[chuong-trinh-nhac-ly-abrsm]]) và phần đầu của giáo trình hoà âm ([[giao-trinh-hoa-am]]) và hình thức ([[lo-trinh-hinh-thuc]]).

## Cách đọc
1. Ôn lại Quyển 1 nếu một bài nhắc đến khái niệm còn mơ hồ.
2. Ở các phần hoà âm và hình thức, **chơi mọi ví dụ trên đàn** và nghe bản thu được gợi ý; nhạc lý ở mức này phải nghe được, không chỉ đọc được.
3. Làm bài tập ôn tập cuối mỗi phần và đánh dấu đã học từng bài.

Sau Quyển 2, đường đi tiếp là [[giao-trinh-hoa-am]] (hoà âm bốn bè đầy đủ), [[lo-trinh-hinh-thuc]] và [[phuong-phap-phan-tich-tac-pham]].
`,
    parts: [
      {
        title: 'Nhịp nâng cao',
        intro: 'Quyển 1 dừng ở nhịp đơn, nhịp kép 6/8 và liên ba. Phần này mở rộng sang nhịp lấy đà, nhịp hỗn hợp (5/8, 7/8), hemiola, đa nhịp và nhạc không có vạch nhịp.',
        chapters: [
          { slug: 'nhip-lay-da', focus: 'Ô lấy đà và cách tính ô cuối.' },
          { slug: 'nhip-hon-hop', focus: 'Nhóm 2 + 3 và 3 + 2 + 2; đếm bằng phách không đều.' },
          { slug: 'hemiola', focus: 'Ba nhóm hai phách đặt vào khoảng thời gian của hai nhóm ba phách.' },
          { slug: 'da-nhip', focus: 'Hai nhịp cùng lúc; tập 2 chọi 3 trên đàn.' },
          { slug: 'nhip-tu-do-va-ky-hieu-khong-nhip', focus: 'Đọc nhạc không vạch nhịp.' },
        ],
        exercises: [
          'Vỗ các nhóm 5/8 (2 + 3, 3 + 2) và 7/8 (2 + 2 + 3), đếm to.',
          'Tập 2 chọi 3 rồi 3 chọi 4 trên đàn, hai tay hai nốt khác nhau.',
          'Tìm hemiola ở cuối một bài minuet hoặc courante Baroque.',
        ],
      },
      {
        title: 'Âm giai, điệu thức và giọng',
        intro: 'Ngoài trưởng và thứ còn các điệu thức cổ, âm giai toàn cung, và những câu hỏi gốc rễ: điệu tính là gì, vì sao 12 nửa cung lại "bằng nhau". Phần này cũng dạy dịch giọng — kỹ năng hằng ngày của người đệm đàn.',
        chapters: [
          { slug: 'dieu-thuc', focus: 'Các điệu thức nhà thờ: cách nghĩ thực hành và màu sắc từng điệu.' },
          { slug: 'dieu-tinh', focus: 'Trung tâm, sức hút và vai trò của âm dẫn.' },
          { slug: 'am-giai-toan-cung', focus: 'Sáu nốt cách đều; màu ấn tượng.' },
          { slug: 'dich-giong', focus: 'Dịch theo quãng và theo bậc; dịch hoá biểu.' },
          { slug: 'chuoi-boi-am', focus: 'Nền âm học của quãng 8, 5, 3.' },
          { slug: 'luat-binh-quan', focus: 'Vì sao piano chia quãng 8 thành 12 nửa cung bằng nhau.' },
        ],
        exercises: [
          'Chơi bảy điệu thức bắt đầu từ Rê (Rê Dorian, Rê Phrygian…), ghi công thức cung – nửa cung.',
          'Dịch một bài hát thiếu nhi từ Đô trưởng sang Fa, Sol và Rê trưởng, viết ra và chơi.',
          'Trên đàn, tìm các bồi âm 2 – 6 của nốt Đô 2 (C2).',
        ],
      },
      {
        title: 'Hợp âm bảy và chức năng hoà âm',
        intro: 'Phần trung tâm của Quyển 2: hợp âm bảy, ba chức năng chủ – hạ át – át, nốt ngoài hợp âm, hợp âm át phụ, chuyển giọng, nhịp điệu hoà âm, dẫn giọng và cách đặt hợp âm cho một giai điệu.',
        chapters: [
          { slug: 'hop-am-bay', focus: 'Hợp âm 7 át (V7), quy tắc giải quyết nốt 7, các hợp âm 7 trong giọng trưởng.' },
          { slug: 'chuc-nang-hoa-am', focus: 'Ba nhóm chức năng và vòng T – S – D – T.' },
          { slug: 'vong-hop-am', focus: 'Những vòng hợp âm hay gặp nhất.' },
          { slug: 'dan-giong', focus: 'Nối hợp âm gần nhất; tránh song song quãng 5, quãng 8.' },
          { slug: 'not-ngoai-hop-am', focus: 'Nốt lướt, nốt thêu, nốt chờ, nốt luyến.' },
          { slug: 'hop-am-at-phu', focus: 'V/V, V/vi: nhận ra qua dấu hoá bất thường.' },
          { slug: 'chuyen-giong', focus: 'Chuyển sang giọng gần qua hợp âm chung.' },
          { slug: 'nhip-dieu-hoa-am', focus: 'Tốc độ đổi hợp âm, nhanh dần về kết.' },
          { slug: 'phoi-hoa-am-giai-dieu', focus: 'Quy trình đặt hợp âm cho giai điệu.' },
        ],
        exercises: [
          'Viết V7 ở mọi giọng trưởng đến 4 dấu, cả ba thế đảo, và giải quyết về I.',
          'Phân tích hợp âm 8 ô đầu một sonatina (ví dụ Clementi op. 36 số 1) bằng số La Mã.',
          'Đặt hợp âm cho một giai điệu dân ca 8 ô theo quy trình trong bài cuối phần, rồi đệm bằng tay trái.',
          'Tìm một hợp âm át phụ và một chỗ chuyển giọng trong bài đang tập.',
        ],
      },
      {
        title: 'Giai điệu và hình thức',
        intro: 'Nhạc lý không dừng ở hợp âm: một bản nhạc được xây từ motif, câu, đoạn, rồi các khuôn hình thức. Phần này đi từ ý nhạc nhỏ nhất đến hình thức hai đoạn, ba đoạn, biến tấu và rondo — đủ để nhìn ra "kiến trúc" của hầu hết bài piano ở trình độ trung cấp.',
        chapters: [
          { slug: 'giai-dieu', focus: 'Đường nét, đi bậc và nhảy, đỉnh giai điệu.' },
          { slug: 'motif', focus: 'Ý nhạc nhỏ nhất và cách biến đổi nó.' },
          { slug: 'cau-nhac', focus: 'Câu, đoạn; câu hỏi – câu đáp; sentence và period.' },
          { slug: 'hinh-thuc-am-nhac', focus: 'Các tầng của hình thức; chữ cái A, B.' },
          { slug: 'hinh-thuc-hai-doan', focus: 'Hai đoạn đơn và hai đoạn có tái hiện.' },
          { slug: 'hinh-thuc-ba-doan', focus: 'ABA và tái hiện.' },
          { slug: 'bien-tau', focus: 'Giữ cái gì, đổi cái gì qua các lần biến tấu.' },
          { slug: 'rondo', focus: 'ABACA: chủ đề quay lại.' },
        ],
        exercises: [
          'Chia câu và đoạn cho 3 bài piano đang tập; ghi kết ở cuối mỗi câu.',
          'Vẽ sơ đồ hình thức (A, B, A′…) cho một minuet và một rondo.',
          'Viết một giai điệu 8 ô kiểu câu hỏi – câu đáp, kết nửa ở ô 4 và kết trọn ở ô 8.',
        ],
      },
      {
        title: 'Ký âm nâng cao và tổng ôn',
        intro: 'Phần cuối chuẩn bị cho việc đọc nhạc ngoài piano: nhạc cụ dịch giọng và tổng phổ, bè trầm số, giản phổ, các ký hiệu ít gặp — và hai chương ôn theo chương trình nhạc lý cấp 3 – 4 và cấp 5.',
        chapters: [
          { slug: 'nhac-cu-dich-giong-va-doc-tong-pho', focus: 'Đọc bè clarinet, horn; thứ tự nhạc cụ trong tổng phổ.' },
          { slug: 'bass-so', focus: 'Đọc các số cơ bản 6, 6/4, 7, 6/5.' },
          { slug: 'gian-pho-ky-am-so', focus: 'Đọc và chuyển giản phổ sang khuông nhạc.' },
          { slug: 'ky-hieu-nang-cao', focus: 'Nhận ra các ký hiệu đặc biệt.' },
          { slug: 'nhac-ly-cap-3-4', focus: 'Ôn theo chương trình cấp 3 – 4.' },
          { slug: 'nhac-ly-cap-5', focus: 'Ôn theo chương trình cấp 5.' },
        ],
        exercises: [
          'Viết lại một giai điệu cho clarinet Si♭ và horn Fa (giọng viết).',
          'Chơi một bè trầm số 8 ô có 6 và 6/4 trên đàn.',
          'Làm trọn một đề nhạc lý cấp 5 trong 2 giờ, tự chấm theo đáp án.',
        ],
      },
    ],
  },
  {
    id: 'hoa-am-the-ky-xx',
    title: 'Hoà Âm Thế Kỷ XX',
    volume: 'Vincent Persichetti',
    subtitle: 'Đọc theo Twentieth-Century Harmony (1961): quãng và độ căng, thang âm, hợp âm chồng quãng 3, quãng 4, quãng 2, hợp âm thêm nốt, hợp âm chồng, hợp âm ghép và soi gương; hướng hoà âm, nhịp điệu hoà âm, trang trí; điệu tính, đa điệu tính, phi điệu tính, hoà âm chuỗi; tổng hợp các lối viết.',
    author: 'Lamar',
    audience: 'Sinh viên hoà âm nâng cao, sáng tác, lý luận; người chơi nhạc muốn hiểu chất liệu hoà âm của âm nhạc thế kỷ XX',
    hue: 200,
    glyph: '♯',
    preface: `
**Vincent Persichetti** (1915 – 1987), nhà soạn nhạc và giáo sư ở Juilliard, viết *Twentieth-Century Harmony* (Norton, 1961) như một bản kê những chất liệu hoà âm mà các nhà soạn nhạc nửa đầu thế kỷ XX thực sự dùng — không phải một hệ thống riêng của tác giả. Sách đi từ quãng, thang âm, qua từng họ hợp âm, tới chuyển động, thời gian và tổ chức điệu tính, rồi khép lại bằng nghệ thuật phối các lối viết với nhau.

## Tinh thần của cuốn này
Mỗi bài tóm lược một chương bằng lời của bộ bài, trích ngắn kèm số trang bản in. Sách còn bản quyền (Norton vẫn in) nên không dịch nguyên văn và không in lại ví dụ nhạc hay bài tập; các ví dụ nhạc trong bài do người biên soạn tự viết để minh hoạ ý. Bài tập cuối mỗi bài phỏng theo tinh thần bài tập của sách, có ghi số bài và trang để bạn tra bản gốc.

## Cách đọc
1. Đọc Phần I trước: cách Persichetti đo độ căng của quãng (thuận mở, thuận êm, nghịch nhẹ, nghịch gắt) được dùng suốt các chương sau.
2. Phần II có thể đọc theo bất kỳ thứ tự nào; mỗi bài là một họ hợp âm.
3. Phần III và IV cần đã nắm Phần II. Bài 13 nên đọc cuối cùng.
`,
    parts: [
      { title: 'Vật liệu gốc', intro: 'Quãng và thang âm: hai thứ mọi hợp âm được dựng nên từ đó.', chapters: [
        { slug: 'hoa-am-the-ky-xx-lo-trinh', focus: 'Sách nói gì, cách sắp xếp, giới hạn của bản tóm lược.' },
        { slug: 'persichetti-quang', focus: 'Bốn mức căng; quãng 4 và tritone; thể đảo, khoảng cách; phân loại hợp âm; bồi âm; chất liệu nhạc cụ.' },
        { slug: 'persichetti-thang-am', focus: 'Hợp âm chính của điệu thức; tối – sáng; đa điệu thức; thang nhân tạo; ngũ cung, lục âm, toàn cung, cromatic.' },
      ], exercises: ['Kê sáu quãng bên trong ba hợp âm bốn nốt bất kỳ và xếp chúng vào bốn nhóm căng.', 'Viết một câu nhạc ngắn ở Rê lydia sao cho G♯ xuất hiện trong phần lớn hợp âm.'] },
      { title: 'Các họ hợp âm', intro: 'Hợp âm chồng quãng 3, quãng 4, quãng 2, hợp âm thêm nốt, hợp âm chồng, hợp âm ghép và soi gương — mỗi họ một cách nghe và một cách đi.', chapters: [
        { slug: 'persichetti-hop-am-quang-3', focus: 'Vòng quãng 3, quãng 2; hợp âm ba cromatic; mười hai hợp âm chín; 11, 13 đến mười hai âm.' },
        { slug: 'persichetti-hop-am-quang-4', focus: 'Ba loại ba nốt; nối với hợp âm quãng 3; kết quãng 4; hợp âm ghép quãng 4 + quãng 3.' },
        { slug: 'persichetti-hop-am-them-not', focus: 'Năm hợp âm sáu tăng gốc; thêm quãng 2 vào từng loại; êm và gắt; nốt thêm ở bè trầm.' },
        { slug: 'persichetti-hop-am-quang-2', focus: 'Bốn loại ba nốt; tăng đôi và âm nghịch; cụm âm, khung hai bè ngoài, đa cụm âm.' },
        { slug: 'persichetti-hop-am-chong', focus: 'Độ vang theo lớp dưới; bảng theo vòng quãng 5; đối hợp âm; ba lớp trở lên.' },
        { slug: 'persichetti-hop-am-ghep-soi-guong', focus: 'Hợp âm ghép, kim tự tháp, hợp âm hoà nhập; soi gương, thang phản chiếu, gương bàn phím.' },
      ], exercises: ['Viết tám ô đi lần lượt qua hợp âm quãng 3, quãng 4, thêm nốt và quãng 2, giữ một giai điệu chung ở bè trên.', 'Dựng bảng hợp âm chồng trưởng – trưởng trên lớp dưới Đô trưởng sáu – bốn và đánh dấu năm hợp âm vang nhất theo tai bạn.'] },
      { title: 'Chuyển động', intro: 'Hướng của tiến trình, cách nối, nghịch âm, song song, kết; thời gian và cường độ; trang trí và biến đổi.', chapters: [
        { slug: 'persichetti-huong-hoa-am', focus: 'Quãng âm gốc; nối hợp âm cho tươi; nghịch âm tương đối; song song; quãng 5 liên tiếp; kết lừa theo vòng.' },
        { slug: 'persichetti-thoi-gian-cuong-do', focus: 'Nhịp điệu hoà âm; đa nhịp, isorhythm; hoà âm bộ gõ; toàn diatonic; cường độ, dấu lặng.' },
        { slug: 'persichetti-trang-tri-bien-doi', focus: 'Âm trang trí từ thang trên gốc; mở rộng; biến âm, quan hệ chéo; pedal, ostinato; đồng âm.' },
      ], exercises: ['Viết một chuỗi song song tám hợp âm rồi làm mới nó bằng bốn thủ pháp khác nhau.', 'Viết hai kết lừa: một trong vòng quãng 3, một trong vòng quãng 2.'] },
      { title: 'Tổ chức điệu tính và tổng hợp', intro: 'Trung tâm giọng từ điệu tính tới phi điệu tính, đa điệu tính, hoà âm chuỗi; rồi nghệ thuật phối các lối viết trong một tác phẩm.', chapters: [
        { slug: 'persichetti-trung-tam-giong', focus: 'Các cách xác lập trung tâm; chuyển giọng; đa điệu tính theo vòng quãng 5; chuỗi tự do với hợp âm trung tâm.' },
        { slug: 'persichetti-tong-hop', focus: 'Chuyển giữa các kết cấu bằng đảo quãng đặc trưng; chủ đề; hình thức và phong cách.' },
      ], exercises: ['Viết một đoạn song điệu tính Đô / Fa♯ cho piano bốn tay, mỗi tay giữ một thang rõ.', 'Viết một bản ngắn (24 – 32 ô) đi qua ít nhất bốn loại kết cấu hoà âm, ghi rõ thủ pháp chuyển ở mỗi chỗ nối.'] },
    ],
  },
  {
    id: 'hoa-am-co-dien',
    title: 'Hoà Âm Cổ Điển',
    volume: 'Trường phái Nga – Xô viết',
    subtitle: 'Hoà âm bốn bè theo hệ thống chức năng của sách giáo khoa bốn tác giả (Dubovsky – Evseev – Sposobin – Sokolov): hợp âm ba chính, kết, thể đảo, nhóm át và hạ át, lệch giọng và chuyển giọng — đọc kèm sách gốc của trường Petersburg, Sách giáo khoa hoà âm thực hành của Rimsky-Korsakov.',
    author: 'Lamar',
    audience: 'Đã học xong Nhạc Lý Cơ Bản',
    hue: 55,
    glyph: '𝄋',
    coverImage: harmonyCover,
    preface: `
Cuốn này dạy **hoà âm cổ điển** — hoà âm của thời kỳ thông dụng, khoảng 1650 – 1900 — theo cách mà các nhạc viện Nga – Xô viết, và nhiều trường nhạc chịu ảnh hưởng của họ, vẫn dạy: **hệ thống chức năng** T – S – D và **luyện viết bốn bè** từ dễ đến khó.

## Hệ thống của sách
Trình tự các bài bám theo thứ tự chủ đề của *Учебник гармонии* (Giáo trình hoà âm) của **I. Dubovsky, S. Evseev, I. Sposobin, V. Sokolov** — thường gọi là "sách giáo khoa bốn tác giả", in lần đầu ở Moskva năm 1937 – 38. Mỗi bài ghi rõ chủ đề tương ứng trong sách đó ở phần "Mục tiêu bài học"; số thứ tự chủ đề theo các bản in gần đây (2005 – 2012), lệch khoảng hai số so với bản 1965, và vài số ở giữa còn mâu thuẫn giữa các nguồn. Lịch sử, gốc lý thuyết (Riemann qua Catoire) và đặc trưng của sách được trình bày ở bài đầu tiên của Phần I.

Cuốn sách còn đọc kèm **sách gốc của trường hoà âm Petersburg**: *Практический учебник гармонии* (Sách giáo khoa hoà âm thực hành, 1884 – 1886) của **N. A. Rimsky-Korsakov** — cuốn mà sách bốn tác giả kế thừa phần thực hành (luật bốn bè, cách nối hợp âm, họ hàng giọng và chuyển giọng qua hợp âm chung). Nội dung và thí dụ của sách ấy được lồng thẳng vào từng bài cùng chủ đề, ở mục **Theo sách gốc Rimsky-Korsakov** (bài Kết, Hợp âm bảy, Chuyển giọng, Nốt ngoài hợp âm…); bài đầu của Phần I giới thiệu cả cuốn sách — để bạn thấy mỗi quy tắc bắt nguồn từ đâu và sách bốn tác giả đã thêm hệ chức năng như thế nào.

Lưu ý về tên gọi: hệ thống **Taneyev** (S. I. Taneyev, *Đối vị di động của lối viết nghiêm khắc*, 1909) là hệ thống của môn **phức điệu**, không phải của môn hoà âm — xem cuốn *Phức Điệu Nghiêm Khắc* trong tủ sách và bài [[phuc-dieu-nghiem-khac]]. Cuốn sách này theo hệ thống hoà âm của sách bốn tác giả.

## Cách đọc
1. Cần nắm trước: quãng, âm giai, hoá biểu, hợp âm ba và hợp âm bảy — tức là hai quyển *Nhạc Lý Cơ Bản*.
2. Mỗi bài: đọc, **chơi mọi ví dụ trên đàn**, rồi làm bài tập viết bốn bè. Hoà âm học bằng tay và tai, không chỉ bằng mắt.
3. Ở những chỗ hai trường phái giải thích khác nhau, bài có mục **"Hai trường phái"**; bảng đối chiếu đầy đủ ở Phần VI.
4. Làm bài tập ôn tập cuối mỗi phần trước khi sang phần mới.
`,
    parts: [
      {
        title: 'Nhập môn: hai trường phái và hệ chức năng',
        intro: 'Trước khi viết hợp âm đầu tiên, cần biết mình đang học theo truyền thống nào và đọc ký hiệu ra sao. Phần này giới thiệu sách bốn tác giả, so nó với truyền thống phương Tây, và hệ ký hiệu chức năng T – S – D mà cả cuốn sách dùng.',
        chapters: [
          { slug: 'hoa-am-truong-phai-nga-xo-viet', focus: 'Sách bốn tác giả: tác giả, lịch sử, gốc Riemann – Catoire, thứ tự các chủ đề.' },
          { slug: 'hai-truong-phai-hoa-am', focus: 'Hai truyền thống dạy hoà âm và vì sao thư viện trình bày song song.' },
          { slug: 'ky-hieu-chuc-nang-truong-phai-nga', focus: 'Đọc và viết ký hiệu T, S, D, K64, SII, TSVI, DVII7, DD.' },
          { slug: 'he-thong-hoa-am-co-dien', focus: 'Bức tranh chung: hoà âm cổ điển hình thành thế nào (Rameau, Weber, Riemann).' },
        ],
        exercises: [
          'Ghi ký hiệu chức năng cho các hợp âm ba trên bảy bậc của Đô trưởng và La thứ hoà âm.',
          'Viết lại một chuỗi số La Mã (I – IV – V – I, I – ii6 – V7 – I) bằng ký hiệu chức năng kiểu Nga.',
        ],
      },
      {
        title: 'Hợp âm ba chính và kết cấu bốn bè',
        intro: 'Tương ứng các chủ đề 1 – 4 và 8 của sách bốn tác giả: hợp âm ba trưởng và thứ trong kết cấu bốn bè, hệ chức năng của ba hợp âm chính, ba cách nối hợp âm (nối hoà thanh, nối giai điệu, nhảy quãng 3) và phối hoà âm giai điệu bằng ba hợp âm chính.',
        chapters: [
          { slug: 'hop-am-ba', focus: 'Chủ đề 1: hợp âm ba trưởng, thứ; sắp xếp gần và xa.' },
          { slug: 'luat-hoa-am-bon-be', focus: 'Chủ đề 1: kết cấu bốn bè — tầm âm, khoảng cách, nhân đôi, chuyển động bị cấm.' },
          { slug: 'chuc-nang-hoa-am', focus: 'Chủ đề 2: hệ chức năng của các hợp âm ba chính.' },
          { slug: 'noi-hop-am', focus: 'Chủ đề 3 và 8: nối hoà thanh, nối giai điệu, nhảy quãng 3.' },
          { slug: 'dan-giong', focus: 'Dẫn giọng: đi gần nhất, giữ nốt chung, tránh song song quãng 5 – 8.' },
          { slug: 'phoi-hoa-am-giai-dieu', focus: 'Chủ đề 4: phối hoà âm giai điệu bằng T, S, D.' },
        ],
        exercises: [
          'Viết bốn bè chuỗi T – S – D – T ở Đô, Sol, Fa trưởng và La, Mi, Rê thứ, mỗi giọng cả ba cách sắp xếp ban đầu.',
          'Nối T – S và S – D bằng nối hoà thanh, nối giai điệu, rồi bằng nhảy quãng 3; chơi và nghe sự khác nhau.',
          'Phối hoà âm bốn bè cho một giai điệu 8 ô chỉ dùng T, S, D.',
        ],
      },
      {
        title: 'Kết, câu nhạc và các thể đảo',
        intro: 'Tương ứng các chủ đề 9 – 14: kết và câu nhạc, hợp âm bốn sáu kết (K64), hợp âm sáu của các hợp âm chính, nối hai hợp âm sáu, hợp âm bốn sáu lướt và thêu — những công cụ làm cho bè trầm biết "hát".',
        chapters: [
          { slug: 'cau-ket', focus: 'Chủ đề 9 và 20: kết trọn, kết nửa, kết plagal, kết ngắt.' },
          { slug: 'cau-nhac', focus: 'Chủ đề 9: câu nhạc và đoạn nhạc — nơi đặt kết.' },
          { slug: 'hop-am-sau-bon', focus: 'Chủ đề 10 và 14: K64, bốn sáu lướt, bốn sáu thêu.' },
          { slug: 'the-dao-hop-am', focus: 'Chủ đề 11 và 13: hợp âm sáu của T, S, D; nối hai hợp âm sáu.' },
          { slug: 'nhip-dieu-hoa-am', focus: 'Đổi hợp âm ở đâu trong ô nhịp; nhịp điệu hoà âm dồn về kết.' },
        ],
        exercises: [
          'Viết kết trọn có K64 ở năm giọng trưởng và năm giọng thứ.',
          'Phối hoà âm cho một bè trầm cho sẵn có T6, S6, D6 và một hợp âm bốn sáu lướt.',
          'Chia câu và đánh dấu kết trong một chorale bốn bè của Bach.',
        ],
      },
      {
        title: 'Nhóm át và hạ át mở rộng',
        intro: 'Tương ứng các chủ đề 15 – 26: hợp âm bảy át D7 và các thể đảo, hợp âm bậc II (SII, SII6) và trưởng hoà âm, hợp âm bậc VI và kết ngắt, SII7, hợp âm bảy cảm âm DVII7, hợp âm chín át, nốt ngoài hợp âm và mô tiến diatonic.',
        chapters: [
          { slug: 'hop-am-bay', focus: 'Chủ đề 15 – 17: D7, các thể đảo D65, D43, D2 và cách giải quyết.' },
          { slug: 'truong-hoa-am', focus: 'Chủ đề 19: trưởng hoà âm (hạ bậc VI) và hai cách giải thích.' },
          { slug: 'hop-am-cam-am', focus: 'Chủ đề 21 – 22: DVII7 — hợp âm bảy cảm âm, nửa giảm và giảm.' },
          { slug: 'hop-am-mo-rong', focus: 'Chủ đề 23: hợp âm chín át D9 và các hợp âm mở rộng.' },
          { slug: 'not-ngoai-hop-am', focus: 'Nốt lướt, nốt thêu, nốt chờ, nốt luyến trong bốn bè.' },
          { slug: 'mo-tien-hoa-am', focus: 'Chủ đề 26: mô tiến diatonic.' },
        ],
        exercises: [
          'Viết D7 và ba thể đảo ở bốn giọng, giải quyết về T đúng quy tắc nốt 7 và âm dẫn.',
          'Phối hoà âm một giai điệu có SII6 trước K64 ở kết.',
          'Viết một mô tiến diatonic bốn khâu theo vòng quãng 5.',
        ],
      },
      {
        title: 'Hoà âm cromatic: lệch giọng và chuyển giọng',
        intro: 'Tương ứng các chủ đề 33 trở đi: hệ cromatic, lệch giọng bằng hợp âm át phụ, chuyển giọng sang các giọng họ hàng mức một, âm ngân, rồi chuyển giọng xa qua hợp âm Napoli, qua giọng cùng tên và chuyển giọng trùng âm qua hợp âm bảy giảm.',
        chapters: [
          { slug: 'hoa-am-cromatic', focus: 'Bức tranh chung của hoà âm cromatic.' },
          { slug: 'hop-am-at-phu', focus: 'Chủ đề 33 – 34: lệch giọng (отклонение) bằng át phụ, DD.' },
          { slug: 'chuyen-giong', focus: 'Chủ đề 36: chuyển giọng sang giọng họ hàng mức một qua hợp âm chung.' },
          { slug: 'bass-ngan', focus: 'Chủ đề 49: âm ngân (органный пункт).' },
          { slug: 'hop-am-muon', focus: 'Hợp âm của giọng cùng tên; chuyển giọng qua giọng cùng tên.' },
          { slug: 'hop-am-napoli', focus: 'Chủ đề 52 – 59: hợp âm Napoli và chuyển giọng qua Napoli.' },
          { slug: 'hop-am-sau-tang', focus: 'Các hợp âm sáu tăng trước D.' },
          { slug: 'hop-am-bay-giam', focus: 'Hợp âm bảy giảm và chuyển giọng trùng âm.' },
          { slug: 'hop-am-not-chung', focus: 'Hợp âm nốt chung.' },
          { slug: 'hop-am-ba-tang', focus: 'Hợp âm ba tăng.' },
          { slug: 'trung-am-cromatic', focus: 'Quan hệ trung âm cromatic — cầu sang hoà âm thế kỷ 19.' },
        ],
        exercises: [
          'Viết một câu 8 ô ở Đô trưởng có lệch giọng sang Rê thứ và Sol trưởng bằng át phụ.',
          'Chuyển giọng từ Đô trưởng sang năm giọng họ hàng mức một, mỗi lần qua một hợp âm chung khác nhau.',
          'Viết kết có hợp âm Napoli và kết có hợp âm sáu tăng ở La thứ.',
          'Dùng một hợp âm bảy giảm để chuyển từ Đô thứ sang ba giọng khác nhau.',
        ],
      },
      {
        title: 'Phân tích, đối chiếu và tổng ôn',
        intro: 'Phần cuối đưa hoà âm vào tác phẩm thật: cách phân tích hoà âm, bảng đối chiếu hai trường phái cho từng điểm, toàn bộ công thức trên một trang, bảng thuật ngữ, và kỹ năng hoà âm trên đàn phím.',
        chapters: [
          { slug: 'phan-tich-hoa-am', focus: 'Quy trình phân tích hoà âm một tác phẩm.' },
          { slug: 'so-sanh-hai-truong-phai-hoa-am', focus: 'Đối chiếu từng điểm giữa trường phái Nga – Xô viết và phương Tây.' },
          { slug: 'meo-va-cong-thuc-hoa-am', focus: 'Toàn bộ công thức và mẹo nhớ để ôn thi.' },
          { slug: 'thuat-ngu-hoa-am', focus: 'Bảng thuật ngữ hoà âm Việt – Anh (và tên Nga ở các bài liên quan).' },
          { slug: 'ky-nang-dan-phim-chuc-nang', focus: 'Đưa hoà âm lên đàn: chuỗi kết, phối hoà âm, dịch giọng khi đọc.' },
        ],
        exercises: [
          'Phân tích hoà âm bằng ký hiệu chức năng toàn bộ một chorale của Bach và chương 2 một sonatina Cổ điển.',
          'Chơi trên đàn chuỗi T – S – K64 – D7 – T ở mọi giọng đến 4 dấu.',
          'Làm một đề thi hoà âm viết (giai điệu và bè trầm cho sẵn) trong 3 giờ.',
        ],
      },
    ],
  },
  {
    id: 'phuc-dieu-nghiem-khac',
    title: 'Phức Điệu Nghiêm Khắc',
    volume: 'Sergei Taneev',
    subtitle: 'Phức điệu nghiêm khắc theo hệ thống Taneyev và giáo trình Nhạc viện Hà Nội: giai điệu, đối vị đơn giản và phức tạp (chỉ số Iv, Ih), đảo ảnh, ba – bốn bè, mô phỏng, canon và hình thức.',
    author: 'Lamar',
    audience: 'Đã học xong Nhạc Lý Cơ Bản · song song Hoà Âm Cổ Điển',
    hue: 75,
    glyph: '♮',
    coverImage: polyphonyCover,
    preface: `
Cuốn này dạy **phức điệu nghiêm khắc** — lối viết nhiều bè của thanh nhạc nhà thờ thế kỷ 14 – 16 (Palestrina, Lassus, Josquin), được giản lược thành một môn học có quy tắc chặt về giai điệu và về cách kết hợp các giai điệu.

## Hệ thống của sách
- **Sergei Ivanovich Taneyev** (1856 – 1915; tên còn được phiên là Taneev) toán học hoá việc đổi chỗ các bè trong cuốn *Đối vị di động của lối viết nghiêm khắc* (Leipzig, 1909; bản tiếng Anh 1962): mọi trường hợp đối vị phức tạp được tính bằng các chỉ số **Iv** (chiều dọc) và **Ih** (chiều ngang).
- Ở Việt Nam, giáo trình *Phức điệu nghiêm khắc* của **Phạm Tú Hương** (Nhạc viện Hà Nội, 1991; hiệu đính Nguyễn Thụy Loan) trình bày theo hệ thống này. Trình tự các phần của sách — giai điệu, phức điệu tương phản, phức điệu mô phỏng, hình thức — bám theo trình tự đó, như trình bày ở bài đầu tiên của Phần I.
- Cuốn sách chỉ trình bày hệ thống Taneyev. Phương pháp năm loại của **Fux** là một cuốn riêng trong tủ sách: *Những Bước Lên Đỉnh Parnassus*.
- Phần VI gom bảng công thức và thuật ngữ.

## Cách đọc
1. Cần nắm trước: quãng, quãng đảo, thuận – nghịch, điệu thức — tức là hai quyển *Nhạc Lý Cơ Bản*. Có thể học song song *Hoà Âm Cổ Điển*.
2. **Hát một bè, chơi bè kia trên đàn**; phức điệu phải nghe được từng giai điệu riêng.
3. Với đối vị phức tạp, **nghĩ bằng con số**: đổi quãng sang số, cộng chỉ số Iv, rồi tra xem quãng nào đổi tính chất.
4. Làm bài tập ôn tập cuối mỗi phần; câu hỏi ôn tập cuối bài có đáp án ở cuối sách.
`,
    parts: [
      {
        title: 'Nhập môn: khái niệm và quy ước',
        intro: 'Phần mở đầu của giáo trình: phức điệu và đối vị là gì, ba dạng phức điệu (tương phản, mô phỏng, bè tòng), và hệ ký hiệu dùng suốt cuốn sách — ghi quãng bằng số theo Taneyev, ký hiệu bè bằng số La Mã với dấu ±, các chữ viết tắt NT, BT, Iv, Ih, P, R.',
        chapters: [
          { slug: 'phuc-dieu-nghiem-khac', focus: 'Nghiêm khắc và tự do; trường phái Nga – Việt Nam; lộ trình theo giáo trình Nhạc viện Hà Nội.' },
          { slug: 'khai-niem-va-quy-uoc-phuc-dieu', focus: 'Ba dạng phức điệu; ghi quãng bằng số (hệ Taneyev); ký hiệu bè, dấu ± và chữ viết tắt.' },
        ],
        exercises: [
          'Đổi 12 quãng (quãng 2 đến quãng 12, cả thuận và nghịch) sang cách ghi bằng số của Taneyev và ngược lại.',
          'Nghe một đoạn thánh lễ của Palestrina, chỉ ra chỗ phức điệu tương phản và chỗ mô phỏng.',
        ],
      },
      {
        title: 'Giai điệu',
        intro: 'Phần 1 của giáo trình: một giai điệu viết theo lối nghiêm khắc phải đúng ba nhóm quy định — điệu thức diatonic cổ, tiến hành cao độ (liền bậc là chính, nhảy xong phải phản hồi) và tiết tấu (nhịp lớn, không đảo phách). Viết đúng giai điệu là nền của mọi phần sau.',
        chapters: [
          { slug: 'giai-dieu-phuc-dieu-nghiem-khac', focus: 'Điệu thức, tiến hành cao độ và tiết tấu của giai điệu nghiêm khắc.' },
        ],
        exercises: [
          'Viết 4 giai điệu 8 – 12 nhịp ở điệu thức Dorian, Phrygian, Mixolydian và Aeolian, đúng mọi quy định về bước nhảy và phản hồi.',
          'Tự kiểm tra từng giai điệu: đánh dấu mọi bước nhảy và nốt phản hồi, tìm âm hưởng ba cung và mô tiến (phải tránh).',
        ],
      },
      {
        title: 'Phức điệu tương phản: đối vị đơn giản và phức tạp',
        intro: 'Phần 2 của giáo trình — trung tâm của hệ thống Taneyev: đối vị đơn giản hai bè (quãng thuận, quãng nghịch, nốt lưu), rồi đối vị phức tạp với nguyên thể và biến thể, chuyển động chiều dọc (Iv), chiều ngang (Ih), đảo ảnh, tăng thêm quãng bán thuận, và đối vị ba – bốn bè.',
        chapters: [
          { slug: 'doi-vi-don-gian-hai-be', focus: 'Đối tỉ tiết tấu và hướng đi; quãng thuận, quãng nghịch; nốt lưu, lướt, thêu, sớm, thoát.' },
          { slug: 'doi-vi-phuc-tap', focus: 'Nguyên thể – biến thể; ba loại đối vị phức tạp theo giáo trình Việt Nam.' },
          { slug: 'doi-vi-chuyen-dong-chieu-doc', focus: 'Chỉ số Iv: chuyển chỗ, chuyển gần, chuyển xa ở quãng 8, 12, 10; Iv tổng hợp.' },
          { slug: 'doi-vi-chuyen-dong-chieu-ngang', focus: 'Chỉ số Ih; phương pháp bè canon giả; đối vị ngang – dọc.' },
          { slug: 'doi-vi-dao-anh', focus: 'Đảo ảnh (soi gương) và tăng thêm quãng bán thuận.' },
          { slug: 'doi-am-ba-bon-be', focus: 'Ba bè là ba cặp hai bè; Iv1 + Iv2 = Iv3; tam trùng và tứ trùng đối vị.' },
        ],
        exercises: [
          'Viết đối vị đơn giản hai bè (8 – 10 nhịp) trên một giai điệu cho sẵn, có ít nhất hai nốt lưu đúng sơ đồ chuẩn bị – giải quyết.',
          'Viết một nguyên thể dùng được cho biến thể Iv = −7 (chuyển chỗ quãng 8); viết biến thể và kiểm tra mọi quãng đổi tính chất.',
          'Lặp lại với Iv = −11 (chuyển chỗ quãng 12) và Iv = −9 (chuyển chỗ quãng 10).',
          'Viết đối vị ba bè từ một khung hai bè; kiểm tra lần lượt cặp trên, cặp dưới, cặp ngoài.',
        ],
      },
      {
        title: 'Phức điệu mô phỏng: mô phỏng và canon',
        intro: 'Phần 3 của giáo trình: cùng một giai điệu xuất hiện lần lượt ở các bè. Từ mô phỏng đơn giản (P và R, bảy hình thức mô phỏng) đến canon hai bè (canon vô tận, canon mô tiến — chọn quãng bằng công thức Iv) và canon ba, bốn bè với sáu cách xuất phát.',
        chapters: [
          { slug: 'mo-phong-don-gian', focus: 'P và R; bảy hình thức mô phỏng đơn giản; mô phỏng ba – bốn bè và mô phỏng kép.' },
          { slug: 'canon-hai-be', focus: 'Canon vô tận (Iv = 2x) và canon mô tiến (Iv = x + y), loại I và loại II.' },
          { slug: 'canon-ba-bon-be', focus: 'Sáu cách xuất phát; loại và kiểu; cặp bè cần đối vị phức tạp.' },
        ],
        exercises: [
          'Viết mô phỏng đơn giản hai bè ở quãng 5 và ở quãng 8, mỗi bài 8 nhịp, có phần tự do sau khi mô phỏng dừng.',
          'Viết một canon vô tận hai bè ở quãng 8; tính Iv và kiểm tra chỗ nối vòng.',
          'Viết một canon mô tiến hai bè, chỉ rõ x, y và hướng mô tiến.',
        ],
      },
      {
        title: 'Hình thức',
        intro: 'Phần 4 của giáo trình: các kỹ thuật được ghép thành hình thức — đoạn nhạc phức điệu (không chia câu, kết khi mọi bè cùng dừng), thể hai đoạn tương phản và mô phỏng, thể ba đoạn với đoạn giữa tương phản và tái hiện bằng một biến thể; các dạng bốn bè là mầm mống của fugue.',
        chapters: [
          { slug: 'hinh-thuc-phuc-dieu-nghiem-khac', focus: 'Đoạn nhạc phức điệu; thể hai đoạn; thể ba đoạn; mầm mống fugue.' },
        ],
        exercises: [
          'Viết một thể hai đoạn tương phản: đoạn 1 là đối vị hai bè, đoạn 2 là biến thể Iv của đoạn 1.',
          'Viết một thể ba đoạn ngắn ba bè: đoạn 2 chuyển sang giọng át, đoạn 3 tái hiện bằng một biến thể.',
        ],
      },
      {
        title: 'Tra cứu và đối chiếu',
        intro: 'Phần cuối gom những gì cần mở lại nhiều lần khi làm bài: bảng công thức của hệ Taneyev và thuật ngữ Việt – Anh – Nga – Ý.',
        chapters: [
          { slug: 'cong-thuc-phuc-dieu', focus: 'Quãng bằng số, nốt lưu, mọi công thức Iv – Ih và câu kiểm tra trên một trang.' },
          { slug: 'thuat-ngu-phuc-dieu', focus: 'Đối chiếu thuật ngữ Việt – Anh – Nga – Ý của giáo trình.' },
        ],
        exercises: [
          'Dùng mười hai câu kiểm tra để rà lại mọi bài tập đã làm trong sách.',
          'Lập bảng tra Iv cho cả ba trường hợp chuyển chỗ quãng 8, 10, 12 và đánh dấu những quãng đổi tính chất.',
        ],
      },
    ],
  },
  {
    id: 'doi-am-fux',
    title: 'Những Bước Lên Đỉnh Parnassus',
    volume: 'Johann Joseph Fux',
    subtitle: 'Hướng dẫn thực hành nghệ thuật đối âm theo phong cách Palestrina — đọc từ nguyên văn Gradus ad Parnassum (1725): năm loại đối âm, ba – bốn bè, mô phỏng, fugue, đối âm kép và các nguyên tắc sáng tác phức điệu.',
    author: 'Lamar',
    audience: 'Đã học xong Nhạc Lý Cơ Bản · song song Hoà Âm Cổ Điển',
    hue: 25,
    glyph: '𝄞',
    coverImage: fuxCover,
    preface: `
*Gradus ad Parnassum* — "những bậc thang lên núi Parnassus", nơi ở của các nàng thơ — là sách dạy đối âm của **Johann Joseph Fux** (1660 – 1741), nhạc trưởng triều đình Vienna, in năm 1725. Ba thế kỷ nay nó là con đường học đối âm kinh điển của phương Tây.

## Hệ thống của sách
- Sách đọc theo **bản dịch Anh thế kỷ 18** *Practical Rules for Learning Composition* — bản rút gọn bỏ hình thức đối thoại, giữ quy tắc và ví dụ. Năm in của bản dịch chưa chắc (thư mục Thư viện Quốc hội Mỹ ghi [1791?]); chi tiết ở bài đầu tiên.
- Trình tự các phần bám theo trình tự của Fux: đối âm hai bè qua **năm loại** trên cantus firmus, rồi ba bè, bốn bè, mô phỏng, fugue, đối âm kép, fugue nhiều chủ đề, đáp đề và phong cách *a cappella*.
- Mỗi loại có hai lớp bài: **bài luyện tập** (quy tắc, ví dụ đã kiểm, quy trình viết theo các giáo trình hiện đại) và **bài nguyên văn** (những gì chính Fux nói, kể cả chỗ khác giáo trình hiện đại — ghi rõ trong bài).
- Phương pháp của trường phái Nga – Việt Nam (Taneyev) là một cuốn riêng: *Phức Điệu Nghiêm Khắc*.

## Cách đọc
1. Cần nắm trước: quãng, quãng đảo, thuận – nghịch, điệu thức — tức là hai quyển *Nhạc Lý Cơ Bản*.
2. **Đi đúng thứ tự các loại**; mỗi loại viết ít nhất hai bài: đối âm ở trên và ở dưới cantus.
3. **Hát một bè, chơi bè kia trên đàn** — Fux luôn đặt giai điệu đẹp lên trên quy tắc.
4. Làm bài tập ôn tập cuối mỗi phần; câu hỏi ôn tập cuối bài có đáp án ở cuối sách.
`,
    parts: [
      {
        title: 'Nhập môn: Fux và phong cách Palestrina',
        intro: 'Cuốn Gradus ad Parnassum (1725), bản dịch Anh thế kỷ 18 mà sách này đọc theo, thuật ngữ cổ – hiện đại; đối âm là gì, phương pháp năm loại ra đời và được truyền lại thế nào; và phong cách Palestrina — mẫu mực mà Fux muốn học trò đạt tới.',
        chapters: [
          { slug: 'he-thong-fux-gradus-ad-parnassum', focus: 'Nguồn, ấn bản, cấu trúc năm chương; thuật ngữ cổ – hiện đại; các mốc của truyền thống; lộ trình.' },
          { slug: 'doi-am', focus: 'Đối âm là gì: tên gọi, lịch sử, các kiểu chuyển động.' },
          { slug: 'doi-am-5-loai', focus: 'Bối cảnh lịch sử của phương pháp năm loại và vì sao nó sống ba thế kỷ.' },
          { slug: 'phong-cach-palestrina', focus: 'Phong cách thật của thế kỷ 16 mà Fux lấy làm mẫu, theo Jeppesen.' },
        ],
        exercises: [
          'Lập bảng thuật ngữ của bản dịch thế kỷ 18 (concord, discord, minum, crotchet, mi against fa, formal cadence…) với nghĩa hiện nay và tiếng Việt, rồi tự kiểm lại bằng bài mở đầu.',
          'Nghe một Kyrie của Palestrina, ghi lại năm đặc điểm giai điệu (liền bậc, bước nhảy có bù, đỉnh duy nhất…) mà sách sẽ biến thành quy tắc.',
        ],
      },
      {
        title: 'Đối âm hai bè: năm loại',
        intro: 'Chương I của Fux: quãng và chuyển động, cantus firmus, sáu quy tắc chung, rồi năm loại đối âm hai bè trên cantus firmus — nốt chọi nốt, hai nốt, bốn nốt, nối lệch phách, hoa mỹ — đúng con đường mà Haydn, Mozart, Beethoven đã đi.',
        chapters: [
          { slug: 'quang-va-chuyen-dong-doi-am', focus: 'Phân loại quãng, bốn kiểu chuyển động, quãng 5/8 song song và ẩn.' },
          { slug: 'cantus-firmus', focus: 'Viết và kiểm tra giai điệu cho sẵn.' },
          { slug: 'quy-tac-chung-fux', focus: 'Sáu quy tắc chung của Fux; ba điểm của đối âm nốt chọi nốt; nốt áp chót 6 trưởng – 3 thứ.' },
          { slug: 'doi-am-loai-1', focus: 'Luyện loại 1: mở bài, đoạn giữa, kết; quy trình viết từng bước.' },
          { slug: 'doi-am-loai-2', focus: 'Luyện loại 2: nốt lướt ở phách nhẹ, bước nhảy chỉ giữa thuận âm.' },
          { slug: 'doi-am-loai-3', focus: 'Luyện loại 3: bốn nốt đen, nốt thêu, nota cambiata.' },
          { slug: 'doi-am-loai-4', focus: 'Luyện loại 4: chuẩn bị – treo – giải quyết; các nốt treo được phép.' },
          { slug: 'doi-am-loai-5', focus: 'Luyện loại 5: trộn bốn loại, cặp móc đơn, trang trí nốt treo.' },
          { slug: 'nam-loai-hai-be-fux', focus: 'Những gì Fux nói thêm ở từng loại: ô áp chót, nhịp ba, lấp quãng 3, nốt treo là sự trì hoãn của thuận âm.' },
        ],
        exercises: [
          'Trên cantus Dorian của Fux (D – F – E – D – G – F – A – G – F – E – D), viết đủ năm loại, mỗi loại hai lần: đối âm ở trên và ở dưới.',
          'Với mỗi bài loại 4, bỏ hết dấu nối rồi kiểm chuỗi thuận âm còn lại — đúng như cách Fux chứng minh nốt treo chỉ là sự trì hoãn.',
          'Tìm và sửa mọi quãng 5 / 8 ẩn trong các bài đã làm bằng cách điền nốt trung gian vào các bước nhảy cùng chiều.',
        ],
      },
      {
        title: 'Ba và bốn bè',
        intro: 'Fux coi ba bè là kết cấu hoàn hảo nhất vì chứa trọn hợp âm ba; bè thứ tư chỉ là bè nhân đôi. Phần này đi qua năm loại ở ba bè (cantus lần lượt ở bè trên, giữa, dưới) và ở bốn bè: chọn nốt nhân đôi, thứ tự quãng 5 dưới – quãng 3 trên, đi kèm nốt treo, những ngoại lệ Fux tự giải thích.',
        chapters: [
          { slug: 'doi-am-ba-be-fux', focus: 'Hợp âm ba ở mỗi ô; chừa chỗ cho chuyển động ngược chiều; từng loại ở ba bè; quãng 5 được che bởi nốt treo chỉ ở bè giữa.' },
          { slug: 'doi-am-bon-be-fux', focus: 'Bè nhân đôi; phép chia điều hoà; thuận âm đi kèm giữ nguyên khi giải quyết; nhân đôi quãng 2 hơn quãng 4.' },
        ],
        exercises: [
          'Viết loại 1 ba bè trên cantus Dorian ba lần — cantus ở bè trên, giữa, dưới — và đánh dấu những ô không đủ hợp âm ba, kèm lý do.',
          'Viết loại 4 bốn bè trên cùng cantus; ở mỗi nốt treo, ghi thuận âm đi kèm và kiểm nó còn nguyên khi giải quyết.',
        ],
      },
      {
        title: 'Mô phỏng, fugue và đối âm kép',
        intro: 'Nửa sau sách của Fux: mô phỏng và luật giọng của fugue, phương pháp viết fugue hai bè theo từng bước, bè thứ ba – thứ tư và các loại kết, đối âm kép ở quãng 8, 10, 12 cùng hai kiểu đảo ngược chiều, fugue có đối đề và nhiều chủ đề, quy tắc đáp đề, trang trí và phong cách a cappella.',
        chapters: [
          { slug: 'mo-phong-va-fugue-hai-be-fux', focus: 'Mô phỏng và fugue khác nhau thế nào; giọng giới hạn bởi quãng 5 và quãng 4; sáu bước viết fugue hai bè.' },
          { slug: 'fugue-ba-bon-be-fux', focus: 'Đưa bè thứ ba vào bằng hợp âm ba hay nốt treo; kết chính thức, kết giả, tránh kết; thứ tự vào bè bốn bè.' },
          { slug: 'doi-am-kep-fux', focus: 'Bảng đổi quãng và quy tắc ở quãng 8, 10, 12; biến hai bè thành trio, quatuor; đảo ngược chiều đơn và nghiêm.' },
          { slug: 'doi-am-kep', focus: 'Đối âm kép và canon trong nhạc Bach — nơi các quy tắc của Fux trở thành tác phẩm.' },
          { slug: 'fugue-doi-de-va-nhieu-chu-de-fux', focus: 'Đối đề đổi chỗ ở quãng 8; fugue trên cantus firmus; chủ đề cromatic; fugue ba chủ đề.' },
          { slug: 'dap-de-va-trang-tri-fux', focus: 'Bốn quy tắc đáp đề; giai điệu trọng hơn giọng; diminution, nốt sớm; nốt treo theo nhịp; stile a cappella.' },
          { slug: 'fugue', focus: 'Fugue sau Fux: cấu trúc trình bày – đoạn nối – stretto và các kiệt tác của Bach, Beethoven, Shostakovich.' },
        ],
        exercises: [
          'Viết một fugue hai bè ở giọng Rê theo đúng sáu bước của Fux: kết thứ nhất ở bậc V, thứ hai ở bậc III, stretto sau một ô rồi kết cuối.',
          'Viết 8 ô đối âm kép ở quãng 8 (tránh quãng 5, không nhảy vào quãng 8), đảo lại và kiểm; rồi thử biến thành trio bằng cách thêm bè dịch xuống quãng 10.',
          'Đảo ngược chiều nghiêm một giai điệu Đô trưởng theo bảng C ↔ E, D ↔ D, F ↔ B; so với đảo ngược chiều đơn và nhận xét giai điệu nào hay hơn.',
          'Lập đáp đề cho ba chủ đề ở giọng Rê: một chủ đề mở bằng bước nhảy Rê – La, một chủ đề mở bằng La – Rê, một chủ đề cromatic — áp dụng bốn quy tắc đáp đề.',
        ],
      },
      {
        title: 'Tra cứu',
        intro: 'Toàn bộ quy tắc của phương pháp năm loại trên một trang, để mở lại khi làm bài.',
        chapters: [
          { slug: 'cong-thuc-doi-am-fux', focus: 'Bảng quãng, ma trận chuyển động, từng loại, nốt treo, đảo ở quãng 8 – 10 – 12, mười hai câu kiểm tra.' },
        ],
        exercises: [
          'Dùng mười hai câu kiểm tra để rà lại mọi bài tập đã làm trong sách.',
          'Viết từ đầu một bài loại 5 trên cantus mới, chỉ nhìn bảng tra, rồi so với các quy tắc nguyên văn ở Phần II.',
        ],
      },
    ],
  },
  {
    id: 'albrechtsberger',
    title: 'Bass Đi Liên Tục, Hoà Âm và Sáng Tác',
    volume: 'J. G. Albrechtsberger',
    subtitle: 'Tuyển tập ba tập của Albrechtsberger do học trò Seyfried biên tập, dùng để tự học: bass liên tục và hoà âm, năm loại sáng tác nghiêm khắc từ hai đến năm bè, mô phỏng, fugue, đối âm kép, canon, cùng phụ lục về phong cách, nhạc cụ và đọc tổng phổ.',
    author: 'Lamar',
    audience: 'Đã học xong Nhạc Lý Cơ Bản · đọc được khoá Sol và khoá Fa',
    hue: 40,
    glyph: '𝄢',
    coverImage: albrechtsbergerCover,
    preface: `
**Johann Georg Albrechtsberger** (1736 – 1809), nghệ sĩ organ cung đình và nhạc trưởng nhà thờ St. Stephen ở Vienna, là thầy dạy đối âm của Beethoven và Hummel. Cuốn sách này đọc theo tuyển tập ba tập các bài viết của ông, do học trò **Ignaz von Seyfried** biên tập, theo bản dịch Anh của Sabilla Novello (London, 1855).

## Hệ thống của sách
- **Phần I – IV** theo Tập I của bộ sách: bass liên tục và hoà âm — quãng, hợp âm, chuyển động, nghịch âm, quãng ngầm định của từng chữ số, đệm trên bàn phím, sáu tiến hành nguy hiểm, hoà âm thuần khiết, chuyển giọng và kết. Theo lời tựa, Tập I phần lớn do **Seyfried** soạn.
- **Phần V – VIII** theo Tập II và III, là bản thảo của **chính Albrechtsberger**: năm loại sáng tác nghiêm khắc theo phương pháp của Fux ở hai, ba, bốn, năm bè, lối tự do, mô phỏng, đảo, fugue, đối âm kép ở quãng 8 – 10 – 12, fugue kép và canon.
- **Phần IX** là phụ lục về phong cách, nhạc cụ và đọc tổng phổ — chủ yếu lời người biên tập. **Phần X** để tra nhanh.
- Mọi quy tắc ghi theo sách, kèm số trang. Chỗ bản in tự mâu thuẫn, in nhầm, thiếu trang hay OCR chưa đọc chắc đều ghi rõ trong bài.
- Đây là một hệ riêng: không trộn với *Hoà Âm Cổ Điển* (trường phái Nga – Xô viết) hay *Những Bước Lên Đỉnh Parnassus* (Fux), chỉ có liên kết để đối chiếu.

## Cách đọc
1. Học Phần I – IV **trên bàn phím**: mỗi bảng chữ số, mỗi luật nhân đôi phải được chơi ở mọi giọng, như sách dặn.
2. Phần V – VIII học như sách gốc: viết trên một chorale, mỗi loại cả đối âm trên lẫn dưới, tự chấm lỗi theo các danh sách lỗi của Albrechtsberger.
3. Đừng ngại những chỗ sách khác cách dạy hiện nay (mọi quãng 4 là nghịch, hợp âm 11 – 13 trên chủ âm, "kết ngắt" và "kết đánh lừa"…): bài nào cũng chỉ ra chỗ khác và dẫn sang bài tương ứng của thư viện.
4. Làm bài tập ôn tập cuối mỗi phần; câu hỏi ôn tập cuối bài có đáp án ở cuối sách.
`,
    parts: [
      {
        title: 'Nhập môn: bộ sách và người viết',
        intro: 'Bộ sách ba tập ra đời thế nào, ai viết phần nào, cấu trúc và thuật ngữ cổ của bản dịch 1855, tiểu sử Albrechtsberger theo lời sách, và chỗ đứng của ông trong dòng hoà âm Vienna.',
        chapters: [
          { slug: 'he-thong-albrechtsberger', focus: 'Ấn bản, lời tựa của Seyfried, ba tập, thuật ngữ, tiểu sử, lộ trình.' },
          { slug: 'hoa-am-truong-phai-phuong-tay', focus: 'Albrechtsberger trong dòng Vienna: từ bass số đến lý thuyết bậc và sách giáo khoa Mỹ.' },
        ],
        exercises: [
          'Lập bảng thuật ngữ của bản dịch 1855 (thorough-bass, grade, fundamental note, common chord, changing note, class, Inganni…) với nghĩa trong loạt bài, rồi tự kiểm bằng bài mở đầu.',
          'Tóm tắt trong năm câu: phần nào của bộ sách là của Albrechtsberger, phần nào của Seyfried, và vì sao điều đó quan trọng khi trích dẫn.',
        ],
      },
      {
        title: 'Quãng, hợp âm và nghịch âm',
        intro: 'Tập I, §I – XIII và §LVIII – LXI: quãng và các loại, thuận – nghịch, hợp âm hoàn toàn, không hoàn toàn và nghịch, năm loại hợp âm chính, chỗ ngồi của hợp âm trong giọng; bốn kiểu chuyển động, luật nối hợp âm, ba cách dùng nghịch âm, nốt treo và nghịch âm không chuẩn bị.',
        chapters: [
          { slug: 'quang-va-hop-am-albrechtsberger', focus: 'Quãng, thuận – nghịch, quãng 4 thuận và nghịch, hợp âm 7 – 9 – 11 – 13 sinh bằng nốt thêm phía dưới.' },
          { slug: 'chuyen-dong-va-nghich-am-albrechtsberger', focus: 'Sáu luật nối hợp âm; nốt lướt, nốt đổi, nốt treo; chuẩn bị – đánh – giải quyết; anticipation.' },
        ],
        exercises: [
          'Viết và chơi hợp âm 9, 11, 13 theo đúng cách sách sinh ra chúng (thêm nốt quãng 3, 5, 7 dưới hợp âm 7) ở ba giọng; ghi nốt nào thường bị bỏ khi đệm bốn bè.',
          'Với mỗi nghịch âm 2, 4, 4 tăng, 5 giảm, 7, 7 trưởng có quãng 4, 9: chỉ ra nốt nào là nốt nghịch và nó giải quyết đi đâu, rồi chơi trên đàn.',
        ],
      },
      {
        title: 'Bass liên tục trên bàn phím',
        intro: 'Tập I, phần thực hành: quãng ngầm định của từng chữ số và cách ghi số, hợp âm ba ở ba vị trí, nhân đôi, đệm âm giai, số hợp âm mỗi ô, sáu tiến hành nguy hiểm, hợp âm 7 và các dẫn xuất, bài tập và đệm chia hai tay.',
        chapters: [
          { slug: 'bass-so-albrechtsberger', focus: 'Bảng một số và hai số; từng chữ số; dấu ghi; đường cong Telemann.' },
          { slug: 'dem-bass-so-albrechtsberger', focus: 'Ba vị trí, bốn luật nối hợp âm ba, nhân đôi, đệm âm giai, hợp âm mỗi ô, đệm chia hai tay.' },
          { slug: 'sau-tien-hanh-nguy-hiem', focus: 'Sáu chỗ dễ phạm quãng 5 – 8 liền và cách sửa; nối hợp âm 7 và các dẫn xuất.' },
        ],
        exercises: [
          'Đệm âm giai Đô trưởng và La thứ đi lên, đi xuống theo bảng số của sách, ở cả ba vị trí, rồi dịch sang Sol trưởng, Rê thứ, Fa trưởng.',
          'Tự viết một bè bass số 12 ô có đủ sáu tiến hành nguy hiểm, đệm sai từng chỗ rồi sửa theo cách sách chỉ.',
          'Chơi một câu bass số theo kiểu đệm thường rồi theo kiểu đệm chia hai tay ở ba vị trí hoà âm rải.',
        ],
      },
      {
        title: 'Hoà âm thuần khiết, chuyển giọng và kết',
        intro: 'Tập I, §LXXXIV – CXXIV: hoà âm thuần khiết không có quãng 4 thuận, chỗ ngồi và cách dùng mọi quãng tăng – giảm; chuyển giọng sang năm giọng họ hàng và mọi giọng qua hợp âm 7 giảm; bốn loại kết và các kết đánh lừa Inganni.',
        chapters: [
          { slug: 'hoa-am-thuan-khiet-albrechtsberger', focus: 'Vì sao loại quãng 4 thuận; cách xếp hợp âm; bảng quãng tăng – giảm.' },
          { slug: 'chuyen-giong-va-ket-albrechtsberger', focus: 'Năm giọng họ hàng; các con đường chuyển giọng; kết hoàn toàn, không hoàn toàn, ngắt, đánh lừa.' },
        ],
        exercises: [
          'Viết một thánh ca bốn bè 8 ô bằng hoà âm thuần khiết: kiểm từng hợp âm để không có quãng 4 nào giữa các bè trên.',
          'Từ hợp âm Đô trưởng, chuyển sang 6 giọng khác nhau bằng hợp âm 7 giảm và các dạng trùng âm của nó; chơi trên đàn.',
          'Viết ba kết đánh lừa từ Đô trưởng, mỗi kết qua một loại hợp âm khác nhau theo bảng của sách.',
        ],
      },
      {
        title: 'Sáng tác nghiêm khắc hai bè',
        intro: 'Tập II, §CXXVI – CXXXVII — phần chính tay Albrechtsberger viết: điệu thức và giọng, lối nghiêm khắc (stilo alla capella) và lối tự do, rồi năm loại trên chorale với mười luật của loại 1 và các bài mẫu được chấm từng lỗi.',
        chapters: [
          { slug: 'nen-tang-sang-tac-albrechtsberger', focus: 'Thuận – nghịch, chuyển động, điệu thức, giọng gần, âm giai bè nền, nghiêm khắc và tự do.' },
          { slug: 'nam-loai-hai-be-albrechtsberger', focus: 'Mười luật loại 1; loại 2 – 5; nốt đổi của Fux; nốt treo dài – ngắn; những chỗ khác Fux.' },
        ],
        exercises: [
          'Trên một chorale 10 – 12 nốt ở Đô trưởng, viết đủ năm loại, mỗi loại cả đối âm trên và dưới; tự chấm theo mười luật và các danh sách lỗi của sách.',
          'Viết lại một bài loại 1 ở Mi thứ, đánh dấu mọi chỗ Mi contra Fa có thể xảy ra và cách tránh.',
        ],
      },
      {
        title: 'Ba, bốn và năm bè',
        intro: 'Tập II, §CXXXVIII – CXLVII: quãng đi kèm mỗi quãng, năm loại ở ba và bốn bè, bảng đi kèm từng nốt treo, Quarta fundata, chuyển từ lối nghiêm khắc sang lối tự do, và luật nhân đôi khi viết năm bè.',
        chapters: [
          { slug: 'ba-be-albrechtsberger', focus: 'Bảng quãng đi kèm; quãng ẩn được phép; loại 1 – 5 ở ba bè; hợp âm 6/4 rải.' },
          { slug: 'bon-va-nam-be-albrechtsberger', focus: 'Đối âm đều – không đều; Quarta fundata; nốt treo 9, 7, 4, 2 bốn bè; lối tự do; năm bè.' },
        ],
        exercises: [
          'Viết loại 1 và loại 4 ba bè trên cùng chorale, đặt chorale lần lượt ở bè trên, giữa, dưới.',
          'Viết loại 5 bốn bè, rồi viết lại ở lối tự do với ít nhất một nghịch âm không chuẩn bị và một đoạn cromatic, ghi rõ giấy phép nào được dùng.',
        ],
      },
      {
        title: 'Mô phỏng, đảo và fugue',
        intro: 'Tập II, §CXLVIII – CLI: mô phỏng ở mọi quãng và bảy mô phỏng khoa học, bốn loại đảo, rồi fugue — thuật ngữ, đáp đề với bảng đổi quãng, kế hoạch fugue hai bè, luật cho ba bè trở lên, trang trí chủ đề, thứ tự vào bè, ricercata.',
        chapters: [
          { slug: 'mo-phong-va-dao-albrechtsberger', focus: 'Tám mô phỏng đơn; bảy mô phỏng khoa học; đảo đơn, nghiêm, ngược dòng, ngược dòng ngược chiều.' },
          { slug: 'fugue-albrechtsberger', focus: 'Dux – Comes, đáp đề, kế hoạch hai bè, kết đánh lừa trước bè thứ ba, trang trí, thứ tự vào bè.' },
          { slug: 'fugue', focus: 'Fugue sau Albrechtsberger: cấu trúc và kiệt tác của Bach, Beethoven, Shostakovich.' },
        ],
        exercises: [
          'Lấy một chủ đề 4 ô, viết các dạng đảo đơn, đảo nghiêm (bắt đầu trên quãng 7, 6, 3 trưởng), ngược dòng và ngược dòng ngược chiều; giải thích vì sao chủ đề có nốt chấm dôi không hợp với hai dạng sau.',
          'Viết một fugue hai bè ở Fa trưởng theo đúng sáu bước của sách: nửa kết ở V, nửa stretto, nửa kết ở III, stretto, kết.',
          'Lập đáp đề cho ba chủ đề dùng bảng bảy cách đổi quãng.',
        ],
      },
      {
        title: 'Đối âm kép, fugue kép và canon',
        intro: 'Tập III, §CLII – CLVII: fugue trên chorale; đối âm kép ở quãng 8, 10, 12 với các luật và cách thêm bè; fugue hai, ba, bốn chủ đề với đối âm ba – bốn lần; canon — "mô phỏng nghiêm nhất" — từ hai bè đến Inventio ba bè và canon câu đố.',
        chapters: [
          { slug: 'fugue-chorale-va-doi-am-kep-albrechtsberger', focus: 'Fugue chorale; bảng đảo và luật của đối âm kép ở quãng 8, 10, 12.' },
          { slug: 'fugue-kep-va-canon-albrechtsberger', focus: 'Bốn luật đối âm ba lần; các cách đổi chỗ; các loại canon; viết Inventio; ghi canon bằng số.' },
        ],
        exercises: [
          'Viết 8 ô đối âm kép ở quãng 8 theo bốn luật, đảo lại và kiểm; rồi thêm quãng 3 song song để thành ba bè và ghi những chỗ hỏng.',
          'Thử cùng một bài hai bè ở quãng 10 và quãng 12: đánh dấu mọi quãng 3, 6 liền (cấm ở quãng 10) và mọi quãng 6 vào bằng bước nhảy (cấm ở quãng 12).',
          'Viết một Inventio ba bè cùng khoá rồi chuyển thành canon đồng âm vô hạn, có dấu nhắc đúng chỗ.',
        ],
      },
      {
        title: 'Phụ lục: phong cách, nhạc cụ, tổng phổ',
        intro: 'Phụ lục Tập III, phần lớn là lời người biên tập Seyfried: ba phong cách nhà thờ, thính phòng, sân khấu; mô tả nhạc cụ đầu thế kỷ 19; hướng dẫn chơi tổng phổ trên đàn phím và học phối khí.',
        chapters: [
          { slug: 'phu-luc-albrechtsberger', focus: 'Ba phong cách và lạm dụng trong nhạc nhà thờ; nhạc cụ, khoá, kèn chuyển giọng; thứ tự tổng phổ.' },
        ],
        exercises: [
          'Chọn một tổng phổ cổ điển ngắn (một chương Mozart hay Haydn), xếp lại thứ tự nhạc cụ theo đề xuất của sách và rút gọn 8 ô cho piano theo các lời dặn.',
          'So sánh mô tả của sách về viola, trombone, clarinet với sách phối khí hiện đại; ghi ba điểm đã thay đổi.',
        ],
      },
      {
        title: 'Tra cứu',
        intro: 'Các luật chính của cả ba tập trên một trang, kèm số trang để mở lại sách gốc.',
        chapters: [
          { slug: 'tra-cuu-albrechtsberger', focus: 'Bảng luật hoà âm, bass số, năm loại, fugue, đối âm kép và thuật ngữ.' },
        ],
        exercises: [
          'Dùng bảng tra để chấm lại mọi bài tập đã làm trong sách.',
          'Tự viết một bảng so sánh: những chỗ Albrechtsberger nói rõ là khác Fux, và những chỗ ông giữ nguyên.',
        ],
      },
    ],
  },
  {
    id: 'kirnberger',
    title: 'Nghệ Thuật Viết Sạch Trong Âm Nhạc',
    volume: 'J. Ph. Kirnberger',
    subtitle: 'Die Kunst des reinen Satzes in der Musik, Phần I (1774) và Phần II (ba tập, 1776 – 1779): âm giai và chỉnh âm, quãng, hợp âm, câu và kết, chuyển giọng, đối âm đơn và hoa mỹ, bass nền; đặt bass cho giai điệu, điệu thức nhà thờ, giai điệu, nhịp và nhịp điệu, đối âm kép và canon, mẫu nhạc của Bach — kèm gần 1.500 thí dụ cắt từ bản in gốc.',
    author: 'Lamar',
    audience: 'Đã học xong Nhạc Lý Cơ Bản · đọc được khoá Sol và khoá Fa',
    hue: 30,
    glyph: '𝄢',
    coverImage: kirnbergerCover,
    preface: `
**Johann Philipp Kirnberger** (1721 – 1783), nhạc sĩ cung đình và thầy dạy sáng tác của Công chúa Anna Amalia nước Phổ, viết *Die Kunst des reinen Satzes in der Musik* ("nghệ thuật viết sạch trong âm nhạc") để dạy viết hoà âm và đối âm "sạch nhất", dựa trên nguyên lý và trên tác phẩm của các bậc thầy, đứng đầu là J. S. Bach. Cuốn sách này đọc theo **Phần I** (bản Berlin – Königsberg 1774) và **Phần II** (ba tập in năm 1776, 1777 và 1779), đều thuộc phạm vi công cộng.

## Hệ thống của sách
- **Phần I** giới thiệu cuốn sách và người viết.
- **Phần II – III** theo Abschnitt 1 – 5: âm giai và chỉnh âm, quãng, hợp âm, luật nhân đôi, hợp âm 7, nốt treo, lối viết nghiêm và lối viết tự do.
- **Phần IV** theo Abschnitt 6 – 8: câu hoà âm, kết, chuyển giọng gần và xa, enharmonic.
- **Phần V** theo Abschnitt 9 – 11: giai điệu, đối âm đơn từ hai đến sáu bè, đối âm hoa mỹ, nhịp và vũ khúc, chorale và aria.
- **Phần VI** là Phụ lục của Kirnberger: phân tích một bản đàn phím bằng **bass nền** (chỉ hợp âm ba và hợp âm 7).
- **Phần VII – VIII** đọc Phần II, tập 1 (1776): đặt bass cho một giai điệu, điệu thức nhà thờ và tính cách các giọng, giai điệu trôi chảy, chuyển động, loại nhịp và nhịp điệu.
- **Phần IX** đọc tập 2 (1777): đối âm kép ở quãng 8, 10, 12 và canon.
- **Phần X** đọc tập 3 (1779): phần kết về đối âm kép, luật năm bè của Bach, phê bình Rameau, Musikalisches Opfer, thư của A. Scarlatti, chỉnh âm và tranh luận với Marpurg. Ba tập dừng ở đối âm kép; phần về fuga và hình thức Kirnberger hứa không có trong sách.
- Thí dụ nhạc trong mỗi bài là **ảnh cắt từ bản in gốc** (1774 cho Phần I, 1776 – 1779 cho Phần II, ghi tập và trang), đặt đúng chỗ sách bàn đến. Mọi luật ghi theo sách, kèm số trang bản in; câu trích là bản dịch sát từ tiếng Đức. Chỗ bản in sai, chỗ OCR không đọc chắc, chỗ là ý kiến riêng của Kirnberger đều ghi rõ trong bài.
- Đây là một hệ riêng: không trộn với *Hoà Âm Cổ Điển* (trường phái Nga – Xô viết), *Bass Đi Liên Tục, Hoà Âm và Sáng Tác* (Albrechtsberger) hay *Những Bước Lên Đỉnh Parnassus* (Fux), chỉ có liên kết để đối chiếu.

## Cách đọc
1. Học trên **bàn phím**: chơi mọi thí dụ trong bài, nghe từng chỗ ông gọi là "cứng", "khó chịu", rồi chơi cách sửa.
2. Đọc kỹ bốn **bảng gấp** hợp âm ở Phần II: chúng là bản đồ của toàn bộ hoà âm trong sách.
3. Ở Phần V, viết chorale **bốn bè trước**, như Kirnberger dặn, rồi mới viết ba, hai bè và đối âm hoa mỹ.
4. Cuối cùng làm như Phụ lục: chép bass nền dưới một bản nhạc của Bach hay Händel.
5. Làm bài tập ôn tập cuối mỗi phần; câu hỏi ôn tập cuối bài có đáp án ở cuối sách.
`,
    parts: [
      {
        title: 'Nhập môn: cuốn sách và người viết',
        intro: 'Ấn bản 1774, lời đề tặng Anna Amalia, lời tựa về sự tinh khiết cao nhất, sáu điểm của nghệ thuật soạn nhạc, mười một Abschnitt, thuật ngữ, quan hệ với Bach và Rameau.',
        chapters: [
          { slug: 'he-thong-kirnberger', focus: 'Ấn bản, tiểu sử, lời tựa, sáu điểm, cấu trúc, thuật ngữ, ý xuyên suốt, lộ trình.' },
          { slug: 'hoa-am-truong-phai-phuong-tay', focus: 'Kirnberger trong dòng lý thuyết hoà âm phương Tây.' },
        ],
        exercises: [
          'Lập bảng thuật ngữ Đức của sách (reiner Satz, Verwechslung, wesentliche/zufällige Dißonanz, Grundbaß, Periode, Ausweichung…) với nghĩa trong loạt bài, rồi tự kiểm bằng bài mở đầu.',
          'Tóm tắt trong năm câu vì sao Kirnberger đòi "sự tinh khiết cao nhất" ở người mới học, dù chính các bậc thầy vẫn lệch luật.',
        ],
      },
      {
        title: 'Âm giai, quãng và hợp âm',
        intro: 'Abschnitt 1 – 3: âm giai theo chiều dài dây, dẫn âm, chỉnh âm Kirnberger; quãng, thuận – nghịch và âm "i"; hợp âm thuận, nghịch âm ngẫu nhiên và chính yếu, bốn bảng hợp âm.',
        chapters: [
          { slug: 'thang-am-va-chinh-am-kirnberger', focus: 'Chiều dài dây, chia điều hoà – số học, dẫn âm, phản đối bình quân, chỉnh âm chỉ nâng A nửa comma.' },
          { slug: 'quang-va-thuan-nghich-kirnberger', focus: 'Điệu thức xưa, hai bảng gấp, danh mục quãng, thuận nghịch theo tỉ lệ, âm 4 : 7.' },
          { slug: 'hop-am-va-nghich-am-kirnberger', focus: 'Hợp âm ba và thể đảo; nốt treo ra đời; quãng 7 xác định giọng; bốn bảng hợp âm.' },
        ],
        exercises: [
          'Tính chiều dài dây của mọi âm trong chỉnh âm Kirnberger với C = 120 cm; đánh dấu quãng 5 nào không thuần.',
          'Chơi thí dụ C – G – (F) của Abschnitt 3 hai lần: không có quãng 7 và có quãng 7; viết lại bằng lời vì sao quãng 7 "xác định giọng".',
          'Chép một hàng của mỗi bảng gấp hợp âm sang khoá Sol – Fa hiện đại và ghi tên bậc dưới mỗi hợp âm.',
        ],
      },
      {
        title: 'Hoà âm thực hành',
        intro: 'Abschnitt 4 – 5: luật nhân đôi, hợp âm 6 và 6/4 thuận, hợp âm 7 và thể đảo, nốt treo quãng 4 và quãng 9, lối viết nghiêm và lối viết tự do.',
        chapters: [
          { slug: 'hop-am-ba-va-hop-am-sau-kirnberger', focus: 'Không nhân đôi dẫn âm; hợp âm ba giảm; khi nào lấy quãng 8 trên hợp âm 6; 6/4 thuận và 6/4 nghịch.' },
          { slug: 'hop-am-bay-va-not-treo-kirnberger', focus: 'Hai tác dụng của quãng 7; quãng 7 không thật; ba thể đảo; nốt treo như nhịp thơ ngắt giữa từ.' },
          { slug: 'loi-viet-tu-do-kirnberger', focus: 'Lối nghiêm và lối galant; sáu chỗ lệch; giải quyết ở bè khác, bỏ giải quyết; hợp âm 7 giảm.' },
        ],
        exercises: [
          'Viết bốn bè cho chuỗi C – F – G7 – C ở ba giọng, không nhân đôi dẫn âm; rồi cố ý nhân đôi để nghe quãng 8 cấm.',
          'Viết một chuỗi hợp âm 6 đi bậc tám ô, xen kẽ nhân đôi quãng 6 và quãng 3, thêm nốt treo ở ô chẵn.',
          'Lấy một đoạn ở lối nghiêm trong bài và viết lại theo lối tự do: giải quyết quãng 7 ở bass, rồi bỏ qua một hợp âm giải quyết.',
        ],
      },
      {
        title: 'Câu, kết và chuyển giọng',
        intro: 'Abschnitt 6 – 8: hợp âm như từ, câu như câu nói; kết trọn, nửa, gãy; năm giọng gần, bảng chuyển giọng nhanh nhất; giọng xa, đổi vai âm bass, enharmonic qua hợp âm 7 giảm.',
        chapters: [
          { slug: 'cau-va-ket-kirnberger', focus: 'Ba cách nối chặt; kết trọn, kết kép, Inganno, sixte ajoutée; câu dài trên hai hợp âm.' },
          { slug: 'chuyen-giong-kirnberger', focus: 'Tính cách của giọng; bảng họ hàng; âm lạ báo giọng mới; bảng chuyển giọng; bảy luật chung.' },
          { slug: 'chuyen-giong-xa-kirnberger', focus: 'Giọng phụ thành giọng chính; bảng giọng xa; đổi vai âm bass; bốn âm gốc của hợp âm 7 giảm.' },
        ],
        exercises: [
          'Viết một câu tám ô ở C dur chỉ trên hai hợp âm C và G7 mà không đơn điệu, chia bằng một nửa kết và một kết trọn.',
          'Theo bảng chuyển giọng nhanh nhất, viết sáu bước chuyển từ hợp âm bậc 4 của G dur sang năm giọng gần của G dur.',
          'Từ hợp âm 7 giảm h – d – f – as, viết bốn kết vào bốn giọng khác nhau bằng cách đổi tên một âm.',
        ],
      },
      {
        title: 'Giai điệu và đối âm',
        intro: 'Abschnitt 9 – 11: bước cấm và đối nghịch chéo; đối âm đơn bốn, ba, hai, nhiều bè và chorale mẫu; giai điệu như bước đi, nhịp và vũ khúc, rải và nốt lướt, chorale của Anna Amalia, "mỗi aria là một chorale".',
        chapters: [
          { slug: 'giai-dieu-va-nghich-cheo-kirnberger', focus: 'Không đi bằng quãng tăng trừ khi tới dẫn âm; quãng giảm; quãng 3 lớn song song.' },
          { slug: 'doi-am-don-kirnberger', focus: 'Bắt đầu bằng bốn bè; xếp theo bồi âm; chống đơn điệu; Bach và mỗi bè một giai điệu; ba, hai, nhiều bè.' },
          { slug: 'doi-am-hoa-my-kirnberger', focus: 'Bước và ô nhịp; rải, nốt lướt đều – không đều, contretems; tempo vũ khúc; chorale, aria.' },
        ],
        exercises: [
          'Viết alto và tenor cho soprano và bass của một chorale của Bach (như Kirnberger đề nghị), rồi so với bản gốc.',
          'Viết bốn bè cho thí dụ chuỗi quãng 3 cuối Abschnitt 9 mà không có quãng 5, 8 cấm.',
          'Lấy một aria Händel quen thuộc, bỏ hết nốt trang trí, viết lại "chorale" còn lại và đặt hoà âm bốn bè.',
        ],
      },
      {
        title: 'Phụ lục: phân tích bằng bass nền',
        intro: 'Phụ lục của Kirnberger: một bản đàn phím với ba dòng phân tích; "chỉ có hai hợp âm gốc"; phê bình Rameau.',
        chapters: [
          { slug: 'bass-nen-va-phu-luc-kirnberger', focus: 'Ba dòng phân tích; hợp âm ba và hợp âm 7 là hai hợp âm gốc duy nhất; sixte ajoutée; cách tự làm.' },
        ],
        exercises: [
          'Chép bass nền, dòng nốt treo và Generalbaß cho 16 ô đầu một prelude của Bach theo đúng lối Phụ lục.',
          'Tìm trong bản phụ lục ba chỗ nốt lướt không đều và giải thích vì sao bass nền không đặt hợp âm trên chúng.',
        ],
      },
      {
        title: 'Phần II: đặt bass, điệu thức và giai điệu',
        intro: 'Tập 1 (1776), Abschnitt 1 – 3: viết sạch chưa đủ; bốn cách đặt bass và 26 bass cho một chorale; điệu thức nhà thờ, chorale của Bach, ba lớp giọng; giai điệu trôi chảy và tính cách các quãng.',
        chapters: [
          { slug: 'dat-bass-cho-giai-dieu-kirnberger', focus: 'Bốn cách đặt bass; luật nối hợp âm ba; bass theo lời; 26 bass "Ach Gott und Herr"; âm đứng.' },
          { slug: 'dieu-thuc-va-giong-kirnberger', focus: 'Sáu điệu, đích và phó; chorale mẫu; Printz, Buttstett, vị trí nửa cung; kết; dur, moll; ba lớp giọng.' },
          { slug: 'giai-dieu-troi-chay-kirnberger', focus: 'Câu mở đầu; hoà âm dưới giai điệu; âm lạ; từng quãng; đọc lời; chromatic; tính cách quãng.' },
        ],
        exercises: [
          'Đặt bốn bass khác nhau cho một chorale tám ô theo bốn cách của Kirnberger, rồi chọn bass hợp với lời nhất và giải thích.',
          'Hát một giai điệu ngắn ở dorisch rồi ở aeolisch (đổi quãng 6); ghi lại khác biệt tính cách theo cảm nhận của bạn.',
          'Viết một giai điệu tám ô chỉ trên I, IV, V mà vẫn trôi, có đúng một âm lạ ở trọng âm chính.',
        ],
      },
      {
        title: 'Phần II: chuyển động, nhịp và nhịp điệu',
        intro: 'Tập 1, Abschnitt 4: tempo giusto và tính chất chuyển động; các loại nhịp và tính cách của chúng; phách mạnh, nốt kết; câu (Einschnitt), đoạn (Abschnitt), độ dài, Cäsur, nhịp điệu quấn vào nhau.',
        chapters: [
          { slug: 'chuyen-dong-va-loai-nhip-kirnberger', focus: 'Tempo giusto; vì sao chỉ 2, 3, 4 thời; alla breve, 2/4, 6/16, 4/4 lớn và nhỏ, 3/2, 9/8; chọn nhịp cho lời.' },
          { slug: 'nhip-dieu-va-cau-doan-kirnberger', focus: 'Đoạn và câu; chỉ đoạn cuối kết ở chủ; câu 4 ô; câu 3, 5, 7 ô; điểm kết ở thời mạnh; tinh thần đoạn đầu.' },
        ],
        exercises: [
          'Lấy một giai điệu 2/4 và viết lại ở ¢ và ở 6/8 (chia ba); đàn cả ba và mô tả chuyển động khác nhau.',
          'Đếm "eins zwey drey vier" trên ba bài quen thuộc để biết bài nào thật sự bốn thời, bài nào hai thời.',
          'Phân tích câu và đoạn của một menuet của Mozart: số ô mỗi câu, chỗ kết, chỗ Cäsur.',
        ],
      },
      {
        title: 'Phần II: đối âm kép và canon',
        intro: 'Tập 2 (1777), Abschnitt 5: đối âm kép ở quãng 8, 10, 12; hệ các đối âm; phê bình Fux; biến hình giai điệu, ostinato, canon; nghệ thuật hữu ích và "nghệ thuật không ra bánh mì".',
        chapters: [
          { slug: 'doi-am-kep-quang-tam-kirnberger', focus: 'Bảng 9 trừ; luật quãng 5, 4, 9; Versetzung – Verwechslung – Umkehrung; ba, bốn bè; Bach, Gasparini; canon.' },
          { slug: 'doi-am-kep-quang-muoi-va-muoi-hai-kirnberger', focus: 'Không quãng 3, 6 liên tiếp; hai bè thành bốn bè; fuga b moll của Bach; quãng 12 và 6 – 5; Fux; mẹo hai khoá.' },
          { slug: 'canon-va-nghe-thuat-doi-am-kirnberger', focus: 'Đảo chiều, đi ngược, tăng giảm trường độ; trò vô ích; ostinato của Händel và Bach; canon của các con Bach và Fasch.' },
        ],
        exercises: [
          'Viết một đối âm tám ô trên cantus firmus đảo được ở quãng 8 (không quãng 5 ở đầu, cuối; không hai quãng 4 liền), rồi đảo và kiểm tra.',
          'Làm câu ấy đảo được ở quãng 10, rồi thêm bản sao cách quãng 10 để thành ba bè.',
          'Dùng mẹo hai khoá (khoá Sol và khoá soprano) để viết một bè đúng ở cả đối âm quãng 3.',
        ],
      },
      {
        title: 'Phần II: phần kết, mẫu nhạc và chỉnh âm',
        intro: 'Tập 3 (1779): đối âm quãng 7; bênh vực đối âm kép và canon; luật năm bè của Bach; phê bình Rameau; Musikalisches Opfer; nhạc của Anna Amalia và Kirnberger; thư của A. Scarlatti; chỉnh âm và tranh luận với Marpurg.',
        chapters: [
          { slug: 'phan-ket-va-mau-nhac-kirnberger', focus: 'Galilei, Heinichen, Stölzel, C. P. E. Bach; tổng phổ 20 bè chỉ ba bè thật; Regula Bachii; Rameau; canon; Scarlatti, Capranica.' },
          { slug: 'chinh-am-va-tranh-luan-marpurg-kirnberger', focus: 'Quãng 5 10935 : 16384; Euler, Lambert; bài điểm sách Marpurg 1776; "phản Rameau".' },
        ],
        exercises: [
          'Chép năm bè cho một kết hoàn toàn theo luật năm bè của Bach, không nhân đôi dẫn âm, quãng 7, quãng 9.',
          'Giải một canon trong Musikalisches Opfer từ bản ghi một dòng, rồi so với bản giải của Kirnberger.',
          'Tính bằng cent độ lệch của quãng 5 10935 : 16384 so với quãng 5 thuần và quãng 5 bình quân.',
        ],
      },
    ],
  },
  {
    id: 'thu-beethoven',
    essay: true,
    title: 'Thư Của Beethoven',
    volume: '1790 – 1826',
    subtitle: 'Toàn bộ 476 bức thư trong bộ Beethoven’s Letters của Lady Wallace (1866), dịch trọn từng bức từ nguyên văn tiếng Đức trong Briefe Beethovens của Ludwig Nohl (1865) và thư gửi Đại công tước Rudolph của Ludwig von Köchel (1865), kèm chú thích của người biên tập.',
    author: 'Ludwig van Beethoven · Lamar dịch',
    audience: 'Người học và nghiên cứu âm nhạc, người yêu nhạc Beethoven',
    hue: 18,
    glyph: '✉',
    preface: `
Đây là thư từ của **Ludwig van Beethoven**: thư gửi bạn bè thời Bonn, gửi các nhà xuất bản, gửi người bảo trợ và học trò là Đại công tước Rudolph, gửi các em trai và cháu Karl, gửi những người phụ nữ ông yêu; cùng những mẩu giấy, lời đề tặng, lời rao và Di chúc Heiligenstadt.

## Bản dịch
- Thứ tự và số thư theo bộ *Beethoven’s Letters (1790 – 1826)* của Lady Wallace (London, 1866), gồm 476 bức.
- **Lời thư dịch thẳng từ nguyên văn tiếng Đức** trong *Briefe Beethovens* của Ludwig Nohl (Stuttgart, 1865) và *Drei und achtzig neu aufgefundene Original-Briefe… an den Erzherzog Rudolph* của Ludwig von Köchel (Vienna, 1865). Bản tiếng Anh chỉ dùng để đối chiếu.
- Dịch trọn từng bức, giữ nhịp câu, gạch ngang và lối nói của Beethoven; không tóm tắt, không viết lại. Chú thích của Nohl và Köchel dịch đầy đủ; ghi chú của người biên soạn dựa trên nghiên cứu về sau và có nguồn.
- Cách dịch, cách xưng hô, tiền tệ và thuật ngữ âm nhạc thời ấy được giải thích ở bài mở đầu.

## Tiến độ
Sách đang được dịch theo từng đợt, mỗi đợt một chặng đời Beethoven. Các phần dưới đây là những thư đã dịch xong.
`,
    parts: [
      { title: 'Mở đầu', intro: 'Cách dịch; lời tựa của Lady Wallace và của Ludwig Nohl.', chapters: [
        { slug: 'thu-beethoven-loi-tua', focus: 'Cách dịch, xưng hô, thuật ngữ; hai lời tựa.' },
      ], exercises: [] },
      { title: 'Bonn và những năm đầu ở Vienna (1783 – 1802)', intro: 'Thư 1 – 26: từ lời đề tặng năm 11 tuổi đến Di chúc Heiligenstadt.', chapters: [
        { slug: 'thu-beethoven-1783-1802', focus: 'Thư 1 – 26.' },
      ], exercises: [] },
      { title: 'Eroica, Fidelio và lời mời đi Westfalen (1802 – 1808)', intro: 'Thư 27 – 50: lời rao về bản chuyển soạn và in lậu, thư gửi Ries, Fidelio, đơn gửi các nhà hát triều đình, hợp đồng 4000 gulden.', chapters: [
        { slug: 'thu-beethoven-1802-1808', focus: 'Thư 27 – 50.' },
      ], exercises: [] },
      { title: 'Chiến tranh, Bettina và Teplitz (1809 – 1812)', intro: 'Thư 51 – 93: Zmeskall và quán Thiên Nga, thư xin giấy khai sinh, ba bức thư gửi Bettina, nhạc từ thiện cho Graz, gặp Goethe ở Teplitz.', chapters: [
        { slug: 'thu-beethoven-1809-1812', focus: 'Thư 51 – 93.' },
      ], exercises: [] },
      { title: 'Lương nhà Kinsky và buổi hoà nhạc Vittoria (1812 – 1813)', intro: 'Thư 94 – 116: đơn gửi Công nương Kinsky, Rode, nhà Lobkowitz, xin hội trường Đại học, lời cảm ơn sau buổi hoà nhạc ra mắt Giao hưởng cung La và Trận Vittoria.', chapters: [
        { slug: 'thu-beethoven-1812-1813', focus: 'Thư 94 – 116.' },
      ], exercises: [] },
      { title: 'Fidelio dựng lại, vụ Mälzel và Hội nghị Vienna (1814)', intro: 'Thư 117 – 139: Germania, sửa Fidelio cùng Treitschke, bản khai và lời kêu gọi về Mälzel, luật sư Kauka, cantata Khoảnh khắc vinh quang, Trio cung Si giáng.', chapters: [
        { slug: 'thu-beethoven-1814', focus: 'Thư 117 – 139.' },
      ], exercises: [] },
      { title: 'Vụ kiện nhà Kinsky, London và cái chết của em trai Carl (1815)', intro: 'Thư 140 – 162: thư gửi luật sư Kauka và đơn gửi Toà án Landrecht về lương nhà Kinsky, canon tặng Spohr, chào bán tác phẩm sang London qua Salomon và Birchall, xin chỗ ở cho nghệ sĩ cello Kraft, tin em trai Carl mất.', chapters: [
        { slug: 'thu-beethoven-1815', focus: 'Thư 140 – 162.' },
      ], exercises: [] },
      { title: 'Người giám hộ của cháu Karl (1816)', intro: 'Thư 163 – 190: oratorio cho Hội Bạn nhạc, Milder-Hauptmann và một vở opera cho Berlin, Czerny, Ries và Neate ở London, trường nội trú Giannatasio del Rio và "Nữ hoàng Bóng đêm", biên nhận gửi Birchall, thư cuối gửi Kauka.', chapters: [
        { slug: 'thu-beethoven-1816', focus: 'Thư 163 – 190.' },
      ], exercises: [] },
      { title: 'Nhà cửa, người hầu và chiếc máy nhịp (cuối 1816 – đầu 1817)', intro: 'Thư 191 – 215: Birchall, trình bày với Toà Thị chính về việc giám hộ, đề tặng Tứ tấu Op. 95 cho Zmeskall, thư gửi bà Streicher về người hầu, thư gửi Mosel về máy nhịp Mälzel, "quân lệnh" gửi Steiner đòi chữ Hammerklavier.', chapters: [
        { slug: 'thu-beethoven-1816-1817', focus: 'Thư 191 – 215.' },
      ], exercises: [] },
      { title: 'Czerny dạy Karl, lời mời của Hội Philharmonic London (1817)', intro: 'Thư 216 – 245: Steiner và Haslinger, Sonata Op. 101 tặng Dorothea Ertmann, việc học của Karl, thư gửi Czerny về cách dạy đàn, mùa hè ốm ở Nussdorf, các điều kiện sang London viết hai giao hưởng, bìa Ngũ tấu Op. 104.', chapters: [
        { slug: 'thu-beethoven-1817', focus: 'Thư 216 – 245.' },
      ], exercises: [] },
    ],
  },
  {
    id: 'hinh-thuc-am-nhac',
    title: 'Hình Thức Âm Nhạc',
    volume: 'Trường phái Nga – Xô viết',
    subtitle: 'Hình thức và phân tích tác phẩm gộp từ bốn sách: Sposobin, Mazel, Asafyev và Sokolov — từ phương tiện âm nhạc, cấu trúc, chức năng các phần, nguyên tắc phát triển, qua đoạn nhạc, hai – ba đoạn, biến tấu, rondo, sonata, chu kỳ, thanh nhạc, đến fugue, ngữ điệu và hình thức thế kỷ XX.',
    author: 'Lamar',
    audience: 'Đã học Nhạc Lý Cơ Bản và hoà âm cơ bản',
    hue: 18,
    glyph: '𝄐',
    coverImage: formCover,
    preface: `
Cuốn này dạy **hình thức âm nhạc và phân tích tác phẩm** theo truyền thống các nhạc viện Nga – Xô viết, truyền thống mà các nhạc viện Việt Nam tiếp nhận. Thay vì đọc riêng từng sách, cuốn sách **gộp ba sách nền theo chủ đề**, thêm một sách về âm nhạc thế kỷ XX:

| Sách | Đóng góp |
|---|---|
| **I. Sposobin**, *Музыкальная форма* (1947; bản 1984) | Hệ thống thuật ngữ và định nghĩa; trình tự từ đoạn nhạc tới fugue |
| **L. Mazel**, *Строение музыкальных произведений* (1960; bản 1979) | Hình thức gắn với ý nghĩa biểu hiện; phương pháp phân tích tổng thể |
| **B. Asafyev**, *Музыкальная форма как процесс* (1930 / 1947; bản 1971) | Hình thức là quá trình; i:m:t; đồng nhất và tương phản; ngữ điệu |
| **A. Sokolov**, *Введение в музыкальную композицию XX века* (2004) | Hình thức và sáng tác thế kỷ XX: kỹ thuật, văn bản, chủ đề; phân tích Webern, Ives, Denisov, Riley |

## Cấu trúc sách
Mỗi bài là một bài của thư viện Lý thuyết (giữ nguyên đường dẫn), viết như một chương giáo khoa: định nghĩa, giải thích, các dạng, ví dụ tác phẩm mà các sách dẫn, mục **"Ba sách nói gì — đối chiếu"**, **cách phân tích** và **bài tập**. Trích dẫn ghi rõ sách, chương, mục.

## Cách đọc
1. Phần I – II là **công cụ**: đọc kỹ trước khi sang các hình thức.
2. Mỗi hình thức: đọc, rồi **phân tích trên bản nhạc thật** các tác phẩm trong bài tập, nghe bản thu.
3. Đọc lại Phần I sau khi xong cuốn sách.
`,
    parts: [
      { title: 'Nền tảng', intro: 'Hình thức là gì, các phương tiện âm nhạc tạo ra hình thức thế nào, và phân tích một tác phẩm theo phương pháp tổng thể.', chapters: [
        { slug: 'hinh-thuc-va-phan-tich-truong-phai-nga', focus: 'Ba cuốn sách và vị trí của chúng.' },
        { slug: 'hinh-thuc-nga-khai-niem', focus: 'Nội dung và hình thức; quá trình và kết tinh.' },
        { slug: 'hinh-thuc-nga-phuong-tien', focus: 'Giai điệu, hoà âm, tiết tấu và vai trò tạo hình thức.' },
        { slug: 'hinh-thuc-nga-tac-dong-va-phan-tich', focus: 'Nguyên tắc tác động nghệ thuật; phân tích tổng thể.' },
      ], exercises: ['Chọn một bài hát quen thuộc, mô tả hình thức theo nghĩa hẹp (bố cục) và theo nghĩa rộng (các phương tiện tạo tính chất).', 'Tìm trong một tác phẩm piano một chỗ minh hoạ nguyên tắc tác động nhiều mặt và tập trung.'] },
      { title: 'Cấu trúc và các nguyên tắc', intro: 'Công cụ để đọc mọi hình thức: phân đoạn, chức năng các phần, kiểu trình bày, nguyên tắc phát triển.', chapters: [
        { slug: 'hinh-thuc-nga-phan-doan-cau-truc', focus: 'Cezura, cấu trúc, tổng hợp và chia nhỏ.' },
        { slug: 'hinh-thuc-nga-chuc-nang-kieu-trinh-bay', focus: 'Sáu chức năng, bốn kiểu trình bày, i:m:t.' },
        { slug: 'hinh-thuc-nga-nguyen-tac-phat-trien', focus: 'Lặp lại, biến tấu, phát triển, tương phản.' },
      ], exercises: ['Đánh dấu cezura và các cấu trúc trong 16 ô đầu một sonata của Mozart.', 'Xác định kiểu trình bày (trình bày, giữa, kết) của từng phần trong một hình thức ba đoạn.'] },
      { title: 'Các hình thức chủ điệu nhỏ', intro: 'Đoạn nhạc, hai đoạn và ba đoạn đơn, ba đoạn phức — nền của mọi hình thức lớn.', chapters: [
        { slug: 'hinh-thuc-nga-doan-nhac', focus: 'Đoạn nhạc và các dạng phức tạp; dân ca Nga.' },
        { slug: 'hinh-thuc-nga-hinh-thuc-don', focus: 'Hai đoạn, ba đoạn đơn.' },
        { slug: 'hinh-thuc-nga-ba-phan-phuc', focus: 'Ba đoạn phức, trio và episode.' },
      ], exercises: ['Phân tích ba bài trong Album cho tuổi trẻ của Schumann hoặc Tchaikovsky: đoạn nhạc, hai đoạn hay ba đoạn?', 'Vẽ sơ đồ một minuet có trio, ghi số ô và giọng từng phần.'] },
      { title: 'Các hình thức chủ điệu lớn', intro: 'Biến tấu, rondo, sonata, rondo – sonata và các tiền thân cổ.', chapters: [
        { slug: 'hinh-thuc-nga-bien-tau', focus: 'Các loại biến tấu; kiểu Glinka.' },
        { slug: 'hinh-thuc-nga-rondo', focus: 'Rondo cổ, rondo cổ điển, hình thức giống rondo.' },
        { slug: 'hinh-thuc-nga-sonata', focus: 'Phần trình bày, phát triển, tái hiện, coda; các biến thể.' },
        { slug: 'hinh-thuc-nga-rondo-sonata', focus: 'Rondo có phần phụ quan hệ như sonata.' },
        { slug: 'hinh-thuc-nga-sonata-co-va-hai-phan-co', focus: 'Hai đoạn cổ, sonata cổ, sự ra đời của tái hiện trọn.' },
      ], exercises: ['Phân tích chương I một sonata của Haydn hoặc Mozart: ghi ranh giới các phần, giọng, chất liệu.', 'So sánh một rondo và một rondo – sonata của Beethoven.'] },
      { title: 'Chu kỳ, hình thức hỗn hợp, thanh nhạc', intro: 'Tác phẩm nhiều chương, hình thức tự do một chương, hình thức thanh nhạc và opera.', chapters: [
        { slug: 'hinh-thuc-nga-chu-ky', focus: 'Tổ khúc, chu kỳ sonata – giao hưởng.' },
        { slug: 'hinh-thuc-nga-hon-hop-va-ghep-tuong-phan', focus: 'Hình thức hỗn hợp; hình thức ghép tương phản.' },
        { slug: 'hinh-thuc-nga-thanh-nhac', focus: 'Đọc nhạc lời ca; opera; romance.' },
      ], exercises: ['Lập bảng tiến độ, giọng, hình thức từng chương của một sonata bốn chương.', 'Phân tích một romance: hình thức và quan hệ lời – nhạc.'] },
      { title: 'Phức điệu và ngữ điệu', intro: 'Các hình thức phức điệu, và học thuyết ngữ điệu của Asafyev như cách nhìn lịch sử hình thức.', chapters: [
        { slug: 'hinh-thuc-nga-phuc-dieu', focus: 'Mô phỏng, canon, đối âm phức, fugue.' },
        { slug: 'hinh-thuc-nga-ngu-dieu', focus: 'Ngữ điệu, từ điển ngữ điệu, khủng hoảng ngữ điệu.' },
      ], exercises: ['Phân tích phần trình bày một fugue trong Bình quân luật: chủ đề, câu đáp, phản đề, ranh giới.', 'Viết một đoạn ngắn: vì sao một hình thức (ví dụ sonata) "kết tinh" ở một thời kỳ lịch sử, theo Asafyev.'] },
      { title: 'Hình thức và sáng tác thế kỷ XX', intro: 'Theo Sokolov (2004): truyền thống và cách tân, kỹ thuật sáng tác, vấn đề văn bản, phạm trù hình thức và chủ đề trong âm nhạc thế kỷ XX, và các bài phân tích tác phẩm.', chapters: [
        { slug: 'hinh-thuc-nga-xx-truyen-thong-va-van-hoa', focus: 'Truyền thống – cách tân; các vectơ văn hoá; loại hình sáng tác.' },
        { slug: 'hinh-thuc-nga-xx-ly-thuyet-va-ky-thuat', focus: 'Lý thuyết và thực hành; kỹ thuật sáng tác hiện đại.' },
        { slug: 'hinh-thuc-nga-xx-van-ban', focus: 'Mở rộng khái niệm văn bản; ký âm; đa phong cách.' },
        { slug: 'hinh-thuc-nga-xx-hinh-thuc-va-chu-de', focus: 'Phạm trù hình thức và chủ đề trong thế kỷ XX.' },
        { slug: 'hinh-thuc-nga-xx-phan-tich-tac-pham', focus: 'Schnittke, Denisov, Riley, Ives, Webern.' },
        { slug: 'hinh-thuc-nga-lo-trinh', focus: 'Ôn lại toàn bộ lộ trình.' },
      ], exercises: ['Nghe Webern op. 7 số 3 và Ives The Unanswered Question; so sánh cách mỗi tác phẩm tạo ra hình thức.', 'Viết một đoạn ngắn: khái niệm chủ đề của Sposobin còn dùng được tới đâu với âm nhạc thế kỷ XX, theo Sokolov.'] },
    ],
  },
  {
    id: 'phan-tich-tac-pham',
    title: 'Phân Tích Tác Phẩm Âm Nhạc',
    volume: 'Theo giáo trình Nguyễn Thị Nhung',
    subtitle: 'Viết lại theo giáo trình Phân tích tác phẩm âm nhạc (Quyển 1 – bậc đại học) của PGS. TS Nguyễn Thị Nhung, Nhạc viện Hà Nội: nguyên tắc phân tích và mười hình thức, từ đoạn nhạc tới sonata cổ, với phân tích mẫu và nhiều tác phẩm Việt Nam; mỗi chương có đọc thêm theo trường phái Nga – Xô viết.',
    author: 'Lamar',
    audience: 'Đã học Nhạc Lý Cơ Bản và hoà âm cơ bản',
    hue: 32,
    glyph: '𝄋',
    coverImage: analysisCover,
    preface: `
Cuốn này viết lại giáo trình **Phân tích tác phẩm âm nhạc** (Quyển 1 – bậc đại học) của PGS. TS **Nguyễn Thị Nhung** — giáo trình đang dùng ở Nhạc viện Hà Nội (Trung tâm Thông tin – Thư viện Âm nhạc, 2006). Mỗi chương tương ứng một chương giáo trình: định nghĩa, phân loại, ví dụ và phân tích mẫu được trình bày lại bằng lời người biên soạn, có **số trang** để mở sách gốc đối chiếu. Giáo trình còn bản quyền nên cuốn sách không chép nguyên văn; muốn đọc trọn văn bản, bạn tìm sách in ở thư viện nhạc viện.

Giữ đúng tinh thần giáo trình, các hình thức châu Âu được đặt cạnh **tác phẩm Việt Nam** — của Hoàng Việt, Nguyễn Văn Nam, Huy Du, Vĩnh Cát, Trần Tất Toại, Doãn Nho, Nguyễn Xinh và nhiều tác giả khác.

Cuối mỗi chương, người biên soạn thêm **Tư liệu trong thư viện** (bài phân tích tác phẩm sẵn có) và **Đọc thêm** theo các giáo trình Nga – Xô viết đã đọc được (Sposobin, Mazel, Asafyev, Sokolov). Bảng đối chiếu ở chương mở đầu.
`,
    parts: [
      { title: 'Mở đầu', intro: 'Giáo trình, cách dùng cuốn sách, các sách Liên Xô.', chapters: [
        { slug: 'phan-tich-tac-pham-am-nhac-lo-trinh', focus: 'Bảng chương ↔ giáo trình ↔ đọc thêm.' },
      ], exercises: [] },
      { title: 'Phần thứ nhất — Nguyên tắc phân tích tác phẩm âm nhạc', intro: 'Âm nhạc và phương pháp phân tích; tám phương pháp diễn tả; chủ đề và nguyên tắc phát triển; chức năng từng phần; sự phân chia.', chapters: [
        { slug: 'ptam-am-nhac-va-phuong-phap-phan-tich', focus: 'I. Tính chất đặc biệt của âm nhạc, phương pháp phân tích.' },
        { slug: 'ptam-phuong-phap-dien-ta-co-ban', focus: 'II. Giai điệu, hoà âm, tiết tấu – tiết luật, âm sắc, nhịp độ, cường độ, âm vực, cách cấu tạo.' },
        { slug: 'ptam-chu-de-va-nguyen-tac-phat-trien', focus: 'III. Chủ đề âm nhạc; nhắc lại, đổi mới âm điệu, tái hiện.' },
        { slug: 'ptam-chuc-nang-tung-phan', focus: 'IV. Mở đầu, trình bày, nối tiếp, giữa, tái hiện, kết.' },
        { slug: 'ptam-su-phan-chia', focus: 'V. Ngắt, cơ cấu, phần; motif, tiết, câu; cấu trúc câu giai điệu.' },
      ], exercises: ['Lập bảng tám phương pháp diễn tả cho 8 ô đầu chương I Appassionata.', 'Tìm ba hạt nhân trong chủ đề 1 chương I Giao hưởng số 4 của Brahms.', 'Ghi cấu trúc câu giai điệu (chu kỳ, tổng hợp, chia nhỏ) cho ba bài trong Album cho tuổi trẻ của Schumann.'] },
      { title: 'Phần thứ hai — I – V. Đoạn nhạc và các hình thức đơn, phức', intro: 'Đoạn nhạc; hai đoạn đơn; ba đoạn đơn; hai đoạn phức; ba đoạn phức.', chapters: [
        { slug: 'ptam-doan-nhac', focus: 'I. Đoạn nhạc.' },
        { slug: 'ptam-hai-doan-don', focus: 'II. Hai đoạn đơn.' },
        { slug: 'ptam-ba-doan-don', focus: 'III. Ba đoạn đơn.' },
        { slug: 'ptam-hai-doan-phuc', focus: 'IV. Hai đoạn phức.' },
        { slug: 'ptam-ba-doan-phuc', focus: 'V. Ba đoạn phức.' },
        { slug: 'phan-tich-prelude-la-truong-op28-so7', focus: 'Tư liệu: đoạn nhạc.' },
        { slug: 'phan-tich-minuet-sol-truong', focus: 'Tư liệu: hai đoạn.' },
        { slug: 'phan-tich-wilder-reiter', focus: 'Tư liệu: ba đoạn đơn.' },
        { slug: 'phan-tich-menuetto-op2-so1', focus: 'Tư liệu: ba đoạn phức có trio.' },
      ], exercises: ['Phân tích Ngàn tượng Phật của Nguyễn Văn Nam theo sơ đồ a – a1 – a2 – coda.', 'Phân tích Hạnh phúc tuổi xuân của Vĩnh Cát (hai đoạn đơn tái hiện).', 'Phân tích Dòng nước trong của Trần Tất Toại: điệu thức năm âm từng phần.', 'Vẽ sơ đồ Miền Nam quê hương ta ơi của Huy Du (ba đoạn phức).'] },
      { title: 'Phần thứ hai — VI – VII. Rondo và biến tấu', intro: 'Rondo cổ Pháp, cổ điển, thế kỷ XIX – XX, trường hợp đặc biệt; biến tấu nghiêm khắc, tự do, hỗn hợp, kép.', chapters: [
        { slug: 'ptam-rondo', focus: 'VI. Rondo.' },
        { slug: 'ptam-bien-tau', focus: 'VII. Biến tấu.' },
        { slug: 'phan-tich-pathetique-chuong-2', focus: 'Tư liệu: rondo.' },
        { slug: 'phan-tich-fur-elise', focus: 'Tư liệu: rondo.' },
        { slug: 'phan-tich-bien-tau-op26', focus: 'Tư liệu: biến tấu trang sức.' },
      ], exercises: ['Vẽ sơ đồ điệu tính chương kết Concerto violin Mi trưởng của Bach.', 'So sánh chủ đề và biến khúc VI chương III Sonata số 30 của Beethoven.', 'Lập sơ đồ chương kết Giao hưởng số 3 của Beethoven, đánh dấu chỗ chuyển từ nghiêm khắc sang tự do.'] },
      { title: 'Phần thứ hai — VIII – X. Sonata, rondo – sonata, hai đoạn cổ và sonata cổ', intro: 'Sonata cổ điển, lãng mạn, cận đại, trường hợp đặc biệt và sonata Việt Nam; rondo – sonata; hai đoạn cổ và sonata cổ.', chapters: [
        { slug: 'ptam-sonata', focus: 'VIII. Sonata.' },
        { slug: 'ptam-rondo-sonata', focus: 'IX. Rondo – sonata.' },
        { slug: 'ptam-hai-doan-co-va-sonata-co', focus: 'X. Hai đoạn cổ và sonata cổ.' },
        { slug: 'phan-tich-sonata-k545', focus: 'Tư liệu: sonata.' },
        { slug: 'phan-tich-anh-trang-chuong-1', focus: 'Tư liệu: chương chậm mở đầu.' },
        { slug: 'phan-tich-pathetique-chuong-3', focus: 'Tư liệu: rondo – sonata.' },
      ], exercises: ['Phân tích phần trình bày chương I Waldstein: ba giai đoạn nối tiếp, chủ đề hai, kết phần trình bày 38 ô.', 'Lập dàn ý điệu tính phần phát triển chương I Appassionata.', 'So sánh một sonata của Scarlatti với chương I K. 545: tái hiện bắt đầu từ đâu?'] },
    ],
  },
  {
    id: 'tieu-luan-scriabin-sonata-2',
    essay: true,
    title: 'Thủ Pháp Hoà Âm Trong Sonata Số 2 Của Scriabin',
    volume: 'Tiểu luận',
    subtitle: 'Tiểu luận âm nhạc học: thủ pháp hoà âm trong Sonata số 2 Sol♯ thứ Op. 19 "Sonate-Fantaisie" của A. Scriabin, phân tích theo hệ thống lý thuyết chức năng của trường phái Nga – Xô viết.',
    author: 'Lamar',
    audience: 'Sinh viên âm nhạc học, sáng tác và lý luận',
    hue: 280,
    glyph: '𝄐',
    preface: `
Tiểu luận nghiên cứu các thủ pháp hoà âm trong Sonata số 2 giọng Sol♯ thứ Op. 19 (*Sonate-Fantaisie*, 1892 – 1897) của Alexander Scriabin — tác phẩm thường được xem là sonata chuyển tiếp giữa giai đoạn sáng tác chịu ảnh hưởng của Chopin, Liszt và phong cách riêng của nhà soạn nhạc.

Tiến trình hoà âm của hai chương được phân tích theo từng ô nhịp trên văn bản bản in đầu Belaieff 1898, bằng hệ thống ký hiệu chức năng của trường phái Nga – Xô viết, với các hợp âm được ghi theo bậc cụ thể trong giọng. Các ví dụ nhạc được trích từ bản in đầu.
`,
    parts: [
      { title: 'Mở đầu', intro: '', chapters: [
        { slug: 'phan-tich-scriabin-sonata-so-2', focus: 'Lý do chọn đề tài, lịch sử nghiên cứu, mục đích, đối tượng, phạm vi, phương pháp, bố cục.' },
      ], exercises: [] },
      { title: 'Nội dung', intro: '', chapters: [
        { slug: 'scriabin-op19-co-so-ly-thuyet', focus: 'Chương 1. Cơ sở lý luận; tiểu sử và đặc điểm âm nhạc của Scriabin; khái quát về tác phẩm.' },
        { slug: 'scriabin-op19-chuong-1', focus: 'Chương 2. Thủ pháp hoà âm trong chương I (Andante).' },
        { slug: 'scriabin-op19-chuong-2', focus: 'Chương 3. Thủ pháp hoà âm trong chương II (Presto).' },
        { slug: 'scriabin-op19-thu-phap', focus: 'Chương 4. Đặc điểm thủ pháp hoà âm và tính chuyển tiếp của tác phẩm.' },
      ], exercises: [] },
      { title: 'Kết luận', intro: '', chapters: [
        { slug: 'scriabin-op19-ket-luan', focus: 'Kết luận, hạn chế, hướng nghiên cứu; tài liệu tham khảo.' },
      ], exercises: [] },
      { title: 'Phụ lục', intro: '', chapters: [
        { slug: 'scriabin-op19-phu-luc', focus: 'Bảng phân tích hoà âm theo từng ô nhịp.' },
      ], exercises: [] },
    ],
  },
  {
    id: 'neuhaus',
    title: 'Nghệ Thuật Chơi Piano',
    volume: 'Heinrich Neuhaus',
    subtitle: 'Đọc kỹ cuốn sách sư phạm piano kinh điển của người thầy của Richter và Gilels: hình tượng nghệ thuật, nhịp điệu, âm sắc, kỹ thuật, ngón bấm, pedal, quan hệ thầy – trò và đời sống biểu diễn.',
    author: 'Lamar',
    audience: 'Học viên piano từ trung cấp, giáo viên piano',
    hue: 160,
    glyph: '𝄞',
    coverImage: neuhausCover,
    preface: `
**Heinrich Neuhaus** (1888 – 1964) dạy piano ở Nhạc viện Moskva gần nửa thế kỷ; học trò của ông có Sviatoslav Richter, Emil Gilels và nhiều thế hệ nghệ sĩ, giáo viên Xô viết. Cuốn *Об искусстве фортепианной игры* (1958) là những ghi chép của ông về nghề dạy và nghề chơi đàn. Sách này đọc theo bản dịch tiếng Anh *The Art of Piano Playing* (K. A. Leibovitch; Kahn & Averill, 1993), giữ đúng trình tự chương mục của Neuhaus.

## Tinh thần của sách
Neuhaus đặt **âm nhạc lên trước hết**: người chơi phải hiểu và cảm được hình tượng nghệ thuật của tác phẩm, rồi mới tìm phương tiện — nhịp điệu, âm sắc, kỹ thuật — để thể hiện nó. Kỹ thuật, theo ông, là phương tiện tìm ra từ chính yêu cầu của âm nhạc, không phải mục đích tự thân.

## Cách đọc
1. Đọc theo thứ tự: bốn phần đi từ hình tượng, qua thời gian và âm thanh, tới kỹ thuật, rồi người thầy và người nghệ sĩ.
2. Mỗi bài có **Cách luyện tập theo Neuhaus** và **Câu hỏi và bài tập**: làm trên đàn, với đúng các tác phẩm sách nhắc tới.
3. Ví dụ nhạc lấy từ cuốn sách, đặt cạnh đoạn văn nói tới nó.
`,
    parts: [
      { title: 'Mở đầu', intro: 'Neuhaus là ai, vì sao ông viết cuốn sách, và điều quan trọng nhất: hình tượng nghệ thuật.', chapters: [
        { slug: 'neuhaus-lo-trinh', focus: 'Lộ trình bộ bài.' },
        { slug: 'neuhaus-loi-tua-va-tieu-su', focus: 'Tiểu sử; lời tựa; "Thay lời tựa".' },
        { slug: 'neuhaus-hinh-tuong-nghe-thuat', focus: 'Hình tượng nghệ thuật của tác phẩm âm nhạc.' },
      ], exercises: ['Chọn một bài đang tập, viết một đoạn ngắn về hình tượng của nó trước khi chơi, rồi chơi lại và so sánh.'] },
      { title: 'Thời gian và âm thanh', intro: 'Nhịp điệu là đời sống của âm nhạc trong thời gian; âm sắc là chất liệu của nó.', chapters: [
        { slug: 'neuhaus-nhip-dieu', focus: 'Nhịp điệu và nhịp; rubato; các lỗi tiết tấu thường gặp.' },
        { slug: 'neuhaus-am-sac', focus: 'Âm sắc, nghe chính mình, các tầng âm thanh.' },
      ], exercises: ['Ghi âm một bài có rubato; đo xem tổng thời gian có giữ được nhịp độ nền không.', 'Chơi một hợp âm với ba tầng cường độ khác nhau giữa các bè.'] },
      { title: 'Kỹ thuật', intro: 'Sự tự tin, sự tự do, hệ vận động và các yếu tố kỹ thuật; ngón bấm và pedal.', chapters: [
        { slug: 'neuhaus-ky-thuat-nguyen-ly', focus: 'Nhận xét chung; tự tin; hệ vận động.' },
        { slug: 'neuhaus-ky-thuat-tu-do', focus: 'Sự tự do, thả lỏng, bài tập âm giai – hợp âm rải.' },
        { slug: 'neuhaus-cac-yeu-to-ky-thuat', focus: 'Các yếu tố của kỹ thuật piano.' },
        { slug: 'neuhaus-ngon-bam', focus: 'Nguyên tắc chọn ngón.' },
        { slug: 'neuhaus-pedal', focus: 'Pedal.' },
      ], exercises: ['Luyện một đoạn khó theo cách Neuhaus: chậm, đầy đủ âm thanh, rồi tăng dần mà không mất tự do.', 'Viết lại ngón bấm cho một đoạn theo nguyên tắc Neuhaus và giải thích lý do.'] },
      { title: 'Người thầy và người nghệ sĩ', intro: 'Quan hệ thầy – trò, đời sống biểu diễn và lời kết.', chapters: [
        { slug: 'neuhaus-thay-va-tro', focus: 'Thầy và trò.' },
        { slug: 'neuhaus-bieu-dien', focus: 'Hoạt động biểu diễn.' },
        { slug: 'neuhaus-ket-luan', focus: 'Kết luận.' },
      ], exercises: ['Viết một trang về điều Neuhaus đòi hỏi ở người thầy và đối chiếu với cách bạn đang dạy hoặc học.'] },
    ],
  },
  {
    id: 'hanslick',
    title: 'Về Cái Đẹp Trong Âm Nhạc',
    volume: 'Eduard Hanslick',
    subtitle: 'Đọc kỹ cuốn sách nền của mỹ học âm nhạc (Vom Musikalisch-Schönen, 1854): âm nhạc có biểu hiện cảm xúc không, cái đẹp đặc thù âm nhạc, người sáng tác – người diễn – người nghe, âm nhạc và tự nhiên, nội dung và hình thức.',
    author: 'Lamar',
    audience: 'Học viên và giáo viên âm nhạc, người quan tâm tới mỹ học – triết học âm nhạc',
    hue: 60,
    glyph: '❦',
    coverImage: hanslickCover,
    preface: `
**Eduard Hanslick** (1825 – 1904), nhà phê bình âm nhạc ở Vienna và giáo sư mỹ học – lịch sử âm nhạc đầu tiên của Đại học Vienna, viết *Vom Musikalisch-Schönen* (Về cái đẹp trong âm nhạc) năm 1854. Sách mỏng, viết như một bài luận tranh luận, nhưng đặt ra gần như mọi câu hỏi mà mỹ học âm nhạc còn bàn tới hôm nay. Sách này đọc theo bản dịch tiếng Anh của Gustav Cohen (*The Beautiful in Music*, 1891, từ bản Đức in lần 7 năm 1885), ấn bản có lời giới thiệu của Morris Weitz (1957), giữ đúng trình tự bảy chương của Hanslick.

## Tinh thần của sách
Hanslick đi từ **phủ định** sang **khẳng định**: cảm xúc của người nghe không phải nội dung cũng không phải tiêu chuẩn của cái đẹp âm nhạc; cái đẹp ấy nằm trong chính các hình thức âm thanh — "bản chất của âm nhạc là âm thanh và chuyển động". Từ đó ông rút ra cách sáng tác, cách biểu diễn, cách nghe và cách phê bình. Sách có vài đoạn định kiến của thời đại; các bài thuật lại đúng văn bản và ghi rõ đó là định kiến.

## Cách đọc
1. Đọc theo thứ tự: chương I – II phê phán mỹ học cảm xúc, chương III là phần khẳng định, chương IV – VII là các hệ quả.
2. Trích dẫn dịch sát từ bản tiếng Anh của Cohen và ghi số trang ấn bản Weitz; chỗ chưa đối chiếu nguyên văn tiếng Đức được ghi rõ.
3. Mỗi bài có **Câu hỏi và bài tập**: phần lớn là nghe một tác phẩm Hanslick nhắc tới rồi tự kiểm luận điểm của ông.
`,
    parts: [
      { title: 'Mở đầu', intro: 'Hanslick là ai, lời giới thiệu của Weitz và hai luận đề của cuốn sách.', chapters: [
        { slug: 'hanslick-lo-trinh', focus: 'Lộ trình bộ bài.' },
        { slug: 'hanslick-tieu-su-va-loi-tua', focus: 'Tiểu sử; tự trị và dị trị; lời tựa bản in lần 7.' },
      ], exercises: ['Viết một đoạn ngắn tóm tắt luận đề phủ định và luận đề khẳng định của Hanslick bằng lời của bạn.'] },
      { title: 'Phê phán mỹ học cảm xúc', intro: 'Cảm xúc không phải mục đích, cũng không phải nội dung của âm nhạc.', chapters: [
        { slug: 'hanslick-my-hoc-cam-xuc', focus: 'Chương I: cảm giác và cảm xúc; trí tưởng tượng là cơ quan của cái đẹp.' },
        { slug: 'hanslick-am-nhac-co-bieu-hien-cam-xuc', focus: 'Chương II: âm nhạc chỉ tái hiện được động thái của cảm xúc.' },
        { slug: 'hanslick-loi-ca-va-opera', focus: 'Chương II: lời ca, hát nói, opera.' },
      ], exercises: ['Nghe một bản khí nhạc ngắn cùng hai người khác, mỗi người ghi một chữ cho cảm xúc của nó; so sánh kết quả với lập luận "tình yêu – khát khao – sùng đạo" của Hanslick.', 'Hát một aria với lời ngược nghĩa và nhận xét.'] },
      { title: 'Cái đẹp trong âm nhạc', intro: 'Phần khẳng định: cái đẹp đặc thù âm nhạc và những hệ quả cho phê bình.', chapters: [
        { slug: 'hanslick-cai-dep-trong-am-nhac', focus: 'Chương III: âm thanh và chuyển động; arabesque, kính vạn hoa; logic âm nhạc.' },
        { slug: 'hanslick-y-do-va-chuong-trinh', focus: 'Chương III: ý đồ và sáng tạo; Les Adieux; lịch sử và mỹ học.' },
      ], exercises: ['Viết một bài phê bình 300 chữ về một chương sonata chỉ bằng ngôn ngữ âm nhạc (chủ đề, hoà âm, phát triển), không dùng tiểu sử hay cảm xúc.'] },
      { title: 'Người sáng tác, người diễn, người nghe', intro: 'Cảm xúc có chỗ thật trong đời sống âm nhạc — nhưng ở đâu, và nghe thế nào cho đúng.', chapters: [
        { slug: 'hanslick-tac-dong-cua-am-nhac', focus: 'Chương IV: nhà soạn nhạc như nhà điêu khắc; người diễn; âm nhạc và thần kinh.' },
        { slug: 'hanslick-cach-nghe-nhac', focus: 'Chương V: nghe bệnh lý và nghe thẩm mỹ.' },
      ], exercises: ['Nghe một chương sonata hai lần: lần đầu thả lỏng, lần sau theo dõi và đoán trước. Ghi lại khác biệt.'] },
      { title: 'Tự nhiên và nội dung', intro: 'Âm nhạc không có mẫu trong tự nhiên; nội dung của nó là các hình thức âm thanh.', chapters: [
        { slug: 'hanslick-am-nhac-va-tu-nhien', focus: 'Chương VI: âm nhạc và tự nhiên.' },
        { slug: 'hanslick-noi-dung-am-nhac', focus: 'Chương VII: nội dung và hình thức; chủ đề là nội dung thật.' },
      ], exercises: ['Chọn một overture có tiêu đề, nghe không biết tên, đặt cho nó ba tên khác; viết vì sao.'] },
      { title: 'Di sản', intro: 'Hanslick đọc lại hôm nay.', chapters: [
        { slug: 'hanslick-di-san-va-tranh-luan', focus: 'Tổng kết; Weitz và IEP; điểm yếu và định kiến của sách.' },
      ], exercises: ['Viết một trang: bạn đồng ý với Hanslick tới đâu?'] },
    ],
  },
  {
    id: 'schopenhauer',
    title: 'Thế Giới Như Là Ý Chí Và Biểu Tượng',
    volume: 'Arthur Schopenhauer',
    subtitle: 'Đọc kỹ tập I tác phẩm chính của Schopenhauer, trọng tâm là mỹ học và âm nhạc: Ý niệm Platon, thiên tài, cái đẹp và cái siêu phàm, hệ thống các nghệ thuật từ kiến trúc tới bi kịch, và §52 — âm nhạc là bản sao trực tiếp của chính ý chí.',
    author: 'Lamar',
    audience: 'Học viên và giáo viên âm nhạc, người quan tâm tới mỹ học – triết học âm nhạc; nên đọc sau hoặc song song Về Cái Đẹp Trong Âm Nhạc (Hanslick)',
    hue: 38,
    glyph: '❦',
    coverImage: schopenhauerCover,
    preface: `
**Arthur Schopenhauer** (1788 – 1860) viết *Die Welt als Wille und Vorstellung* ở Dresden trong những năm 1814 – 1818; tập I ra đời năm 1818/1819. Cuốn sách truyền đạt "một tư tưởng duy nhất" nhìn từ bốn phía — nhận thức, siêu hình học, mỹ học, đạo đức học — và chứa trang triết học về âm nhạc có ảnh hưởng lớn nhất thế kỷ XIX: âm nhạc không sao chép thế giới hiện tượng mà là bản sao trực tiếp của chính ý chí. Sách này đọc theo bản dịch tiếng Anh của E. F. J. Payne (tập I; Falcon's Wing Press 1958, Dover 1969), giữ trình tự các quyển và các đoạn (§) của tác giả.

## Tinh thần của sách
Hai quyển đầu được tóm vừa đủ để hiểu "biểu tượng" và "ý chí"; trọng tâm là **Quyển III** — đọc gần như từng đoạn, với trích dẫn dịch sát và số trang ấn bản Payne — và **§52** về âm nhạc, chia làm hai bài. Thuật ngữ âm nhạc của §52 được dịch theo ngữ cảnh nhạc lý, kèm nhận xét từ góc nhìn nhạc lý hôm nay. Những đoạn định kiến trong sách (hai câu bài Do Thái, sự khinh miệt "đám đông") được thuật đúng và ghi rõ là định kiến.

## Cách đọc
1. Schopenhauer dặn đọc sách **hai lần**; ít nhất hãy đọc lại hai bài về §52 sau khi đã xong Quyển III.
2. Ai chỉ quan tâm âm nhạc: đọc Bài 1 – 4, rồi Phần IV.
3. Mỗi bài có **Câu hỏi và bài tập** — phần lớn là chơi hay nghe một ví dụ trên đàn để tự kiểm luận điểm.
4. Đọc đối chiếu với sách *Về Cái Đẹp Trong Âm Nhạc* của Hanslick: hai cách đối lập để cùng đề cao khí nhạc không lời.
`,
    parts: [
      { title: 'Cuốn sách và nền tảng', intro: 'Schopenhauer là ai, "một tư tưởng duy nhất", và hai phương diện của thế giới: biểu tượng và ý chí.', chapters: [
        { slug: 'schopenhauer-lo-trinh', focus: 'Lộ trình bộ bài; bảng thuật ngữ.' },
        { slug: 'schopenhauer-tieu-su-va-loi-tua', focus: 'Tiểu sử; ba lời tựa; ba đòi hỏi với người đọc.' },
        { slug: 'schopenhauer-the-gioi-la-bieu-tuong', focus: 'Quyển I: thế giới là biểu tượng; nguyên lý lý do đầy đủ.' },
        { slug: 'schopenhauer-the-gioi-la-y-chi', focus: 'Quyển II: thân thể và ý chí; các bậc khách thể hoá; phấn đấu không mục đích.' },
      ], exercises: ['Viết một đoạn ngắn giải thích bằng lời của bạn: vì sao thân thể là "chìa khoá" để Schopenhauer đi từ biểu tượng tới ý chí.'] },
      { title: 'Nhận thức thẩm mỹ', intro: 'Quyển III, §30 – 42: Ý niệm, chủ thể nhận thức thuần tuý, thiên tài, cái đẹp và cái siêu phàm.', chapters: [
        { slug: 'schopenhauer-y-niem-va-chu-the-thuan-tuy', focus: '§30 – 35: Ý niệm Platon; quên mình trong khách thể.' },
        { slug: 'schopenhauer-thien-tai', focus: '§36 – 37: nghệ thuật, thiên tài, trí tưởng tượng, điên loạn.' },
        { slug: 'schopenhauer-cai-dep-va-cai-sieu-pham', focus: '§38 – 42: hai mặt của khoái cảm thẩm mỹ; cái siêu phàm; cái quyến rũ.' },
      ], exercises: ['Nghe một bản nhạc chậm hai lần: lần đầu bình thường, lần sau thử "chỉ hỏi cái gì". Ghi lại khác biệt.', 'Chọn một tác phẩm cho cái đẹp và một tác phẩm cho cái siêu phàm theo định nghĩa của Schopenhauer, giải thích lựa chọn.'] },
      { title: 'Hệ thống các nghệ thuật', intro: 'Quyển III, §43 – 51: từ kiến trúc (bậc thấp nhất) tới bi kịch (bậc cao nhất).', chapters: [
        { slug: 'schopenhauer-kien-truc-den-dieu-khac', focus: '§43 – 47: kiến trúc, nước, vườn, phong cảnh, động vật, điêu khắc, Laocoön.' },
        { slug: 'schopenhauer-hoi-hoa-khai-niem-va-phung-du', focus: '§48 – 50: hội hoạ lịch sử; khái niệm và Ý niệm; phúng dụ.' },
        { slug: 'schopenhauer-thi-ca-va-bi-kich', focus: '§51: thi ca, ca khúc trữ tình, bi kịch.' },
        { slug: 'schopenhauer-bo-sung-quyen-ba', focus: 'Tập II, ch. XXIX – XXXVIII: nghệ thuật trả lời "đời sống là gì?"; tài năng và thiên tài; vần, nhịp và Norma.' },
      ], exercises: ['Lập bảng các nghệ thuật theo bậc khách thể hoá của ý chí và ghi Ý niệm mà mỗi nghệ thuật làm hiện ra.', 'Phân tích một Lied của Schubert theo mô hình "trạng thái trữ tình" ở §51.'] },
      { title: 'Âm nhạc — §52 và chương XXXIX', intro: 'Âm nhạc đứng ngoài mọi nghệ thuật: bản sao trực tiếp của chính ý chí. Hai bài cuối đọc chương bổ sung XXXIX (1844) theo bản Haldane & Kemp.', chapters: [
        { slug: 'schopenhauer-am-nhac-ban-sao-cua-y-chi', focus: 'Vị trí của âm nhạc; phép tương ứng bè trầm – bè giữa – giai điệu với các bậc của tự nhiên; luật bình quân.' },
        { slug: 'schopenhauer-giai-dieu-va-cam-xuc', focus: 'Giai điệu rời và trở về âm chủ; trưởng – thứ; cảm xúc tự thân; lời ca, opera; âm nhạc và triết học.' },
        { slug: 'schopenhauer-sieu-hinh-hoc-am-nhac', focus: 'Tập II, ch. XXXIX (1): bốn bè – bốn giới; hoà âm mở; lời ca và opera; giao hưởng Beethoven.' },
        { slug: 'schopenhauer-nhip-giai-dieu-va-nghich-am', focus: 'Tập II, ch. XXXIX (2): thuận – nghịch; nhịp là đối xứng; giai điệu là chia lìa và hoà giải; nốt treo, át bảy, trưởng – thứ.' },
      ], exercises: ['Chơi một tiến trình I – IV – V – I, nghe riêng từng bè và đối chiếu với bảng tương ứng của Schopenhauer.', 'Hát một giai điệu quen, đánh dấu chỗ rời và trở về âm chủ; chơi lại ở giọng thứ cùng tên và mô tả thay đổi.'] },
      { title: 'Hệ quả và di sản', intro: 'Quyển IV và đời sống của tư tưởng Schopenhauer trong âm nhạc thế kỷ XIX – XX.', chapters: [
        { slug: 'schopenhauer-y-chi-song-va-giai-thoat', focus: 'Quyển IV: khổ đau và buồn chán; lòng trắc ẩn; phủ định ý chí; vị trí của nghệ thuật.' },
        { slug: 'schopenhauer-di-san-am-nhac', focus: 'Wagner, Nietzsche, Brahms, Mahler, Schoenberg; so sánh với Hanslick.' },
      ], exercises: ['Nghe khúc dạo đầu Tristan und Isolde và viết một trang theo ngôn ngữ của §52.', 'Viết một trang so sánh Schopenhauer và Hanslick trên cùng một tác phẩm.'] },
    ],
  },
  {
    id: 'quan-ly-nghe-si',
    title: 'Quản Lý Nghệ Sĩ Trong Kinh Doanh Âm Nhạc',
    volume: 'Paul Allen',
    subtitle: 'Đọc theo Artist Management for the Music Business (bản 5, 2022): nghề quản lý và tự quản lý sự nghiệp âm nhạc — hợp đồng, kế hoạch sự nghiệp, đội ngũ, ba nguồn thu biểu diễn – sáng tác – thu âm, đàm phán và đạo đức.',
    author: 'Lamar',
    audience: 'Nghệ sĩ, ban nhạc muốn tự quản lý sự nghiệp; người muốn làm quản lý nghệ sĩ; giáo viên và nhạc sĩ cần hiểu tiền và hợp đồng trong ngành nhạc',
    hue: 222,
    glyph: '♪',
    coverImage: allenCover,
    preface: `
**Paul Allen** dạy quản lý nghệ sĩ ở Khoa Công nghiệp Ghi âm, Đại học Middle Tennessee State; *Artist Management for the Music Business* in lần đầu năm 2007, bản 5 (Routledge, 2022) thêm một chương cho nghệ sĩ tự quản lý. Sách viết cho cả người quản lý sự nghiệp người khác lẫn nghệ sĩ tự quản lý — mọi điều chỉ khác quy mô.

## Tinh thần của sách
Mỗi bài tóm lược và giải thích một chương bằng lời của bộ bài, trích ngắn kèm số trang bản in; sách còn bản quyền nên không dịch nguyên văn. Sách viết cho thị trường Mỹ – Anh: chỗ nào luật, tổ chức, con số ở Việt Nam khác, bài ghi chú ngắn — nhưng **không thay cho tư vấn pháp lý**. Những chỗ sách sai hay đã lỗi thời được ghi rõ trong bài.

## Cách đọc
1. Nghệ sĩ tự quản lý: Bài 1, 4, 6, 8, rồi Phần IV.
2. Người muốn làm quản lý: đọc theo thứ tự, dừng lâu ở hợp đồng (Bài 7) và đàm phán (Bài 13).
3. Mỗi bài có **Câu hỏi và bài tập** — phần lớn là tính một con số hay soạn một văn bản cho chính sự nghiệp của bạn.
`,
    parts: [
      { title: 'Nghề quản lý', intro: 'Người quản lý làm gì, cần chuẩn bị gì, và tiền bạc của một công ty quản lý.', chapters: [
        { slug: 'quan-ly-nghe-si-lo-trinh', focus: 'Lộ trình bộ bài; sách nói gì và đọc thế nào.' },
        { slug: 'quan-ly-nghe-si-nghe-va-nguyen-tac', focus: 'Thành công; hợp đồng 360; bốn chức năng quản lý; mạng lưới; kỹ năng.' },
        { slug: 'quan-ly-nghe-si-chuan-bi', focus: 'Hoa hồng; mười thực tế; năm nguồn quyền lực; Bộ quy tắc MMF.' },
        { slug: 'quan-ly-nghe-si-khoi-nghiep-va-tien', focus: 'Tầm nhìn, kế hoạch kinh doanh; ngân sách, dòng tiền, báo cáo tài chính; vốn.' },
      ], exercises: ['Viết định nghĩa thành công của bạn trong ba câu và lập ngân sách tháng cho công việc quản lý (hoặc tự quản lý).'] },
      { title: 'Nghệ sĩ và người quản lý', intro: 'Khi nào cần người quản lý, bài học từ người đi trước, tự quản lý, và hợp đồng giữa hai bên.', chapters: [
        { slug: 'quan-ly-nghe-si-nghe-si-chuan-bi', focus: 'Thương mại không phải bán mình; con số; câu hỏi hai chiều.' },
        { slug: 'quan-ly-nghe-si-bai-hoc-tu-nguoi-di-truoc', focus: 'Parker, Angélil, Jeffery, Grant, Landau, Doyle, Pearlman, Kesha…' },
        { slug: 'quan-ly-nghe-si-tu-quan-ly', focus: 'Nghệ sĩ độc lập: người hâm mộ, show diễn, thoả thuận ban nhạc, công cụ.' },
        { slug: 'quan-ly-nghe-si-hop-dong-quan-ly', focus: 'Thời hạn, hoa hồng, hoa hồng sau hợp đồng, vị thành niên; hợp đồng thật.' },
      ], exercises: ['Soạn bản tóm tắt thoả thuận quản lý một trang cho một nghệ sĩ mới: thời hạn, cơ sở và mức hoa hồng, chi phí, hoa hồng sau hợp đồng, điều kiện chấm dứt.'] },
      { title: 'Kế hoạch và kinh doanh', intro: 'Kế hoạch sự nghiệp, thị trường, thương hiệu, đội ngũ và hình thức doanh nghiệp.', chapters: [
        { slug: 'quan-ly-nghe-si-lap-ke-hoach', focus: 'Mục tiêu – chiến lược – chiến thuật; showcase; kế hoạch sự nghiệp tám phần.' },
        { slug: 'quan-ly-nghe-si-hinh-thuc-kinh-doanh', focus: 'Thị trường mục tiêu, thương hiệu, đội ngũ, hình thức doanh nghiệp, website.' },
      ], exercises: ['Lập kế hoạch sự nghiệp 12 tháng theo dàn ý tám phần cho một nghệ sĩ (hoặc chính bạn), kèm SWOT.'] },
      { title: 'Ba nguồn thu', intro: 'Biểu diễn và lưu diễn, sáng tác và xuất bản, thu âm và hãng đĩa.', chapters: [
        { slug: 'quan-ly-nghe-si-luu-dien-va-hang-luu-niem', focus: 'Đặt show, ngân sách, nhà tổ chức, rider, hàng lưu niệm, lưu diễn quốc tế.' },
        { slug: 'quan-ly-nghe-si-thu-nhap-sang-tac', focus: 'Quyền tác giả, xuất bản, tiền cơ học và biểu diễn, streaming.' },
        { slug: 'quan-ly-nghe-si-thu-nhap-thu-am', focus: 'Hợp đồng thu âm, ứng trước, 360, hãng độc lập, đài, tài trợ.' },
      ], exercises: ['Lập bảng mọi nguồn thu của một nghệ sĩ trong một năm, ghi khi nào tiền về, ai thu, ai được chia phần trăm.'] },
      { title: 'Làm việc và dẫn dắt', intro: 'Buổi gặp, đàm phán, đạo đức; cố vấn, huấn luyện và lãnh đạo.', chapters: [
        { slug: 'quan-ly-nghe-si-dieu-hanh-kinh-doanh', focus: 'Buổi gặp 15 phút; đàm phán theo lợi ích; đạo đức; payola.' },
        { slug: 'quan-ly-nghe-si-co-van-va-lanh-dao', focus: 'Cố vấn, huấn luyện, lãnh đạo; lời kết.' },
      ], exercises: ['Tập một buổi giới thiệu nghệ sĩ 15 phút với một người bạn đóng vai hãng đĩa; ghi lại lập trường và lợi ích của mỗi bên.'] },
    ],
  },
  {
    id: 'co-may-hang-dia',
    title: 'Cỗ Máy Hãng Đĩa',
    volume: 'Nick Sadler',
    subtitle: 'Đọc theo The Label Machine (bản 2025): dựng sự nghiệp âm nhạc theo mô hình hãng đĩa — các vai trong ngành nhạc, hai loại bản quyền và bốn dòng tiền, dựng hãng, phân phối, ngân sách, hợp đồng, phát hành và tiếp thị, hệ thống 360°, khi hãng trưởng thành.',
    author: 'Lamar',
    audience: 'Nghệ sĩ tự phát hành nhạc, người muốn mở hãng đĩa độc lập, người quản lý nghệ sĩ, giáo viên và nhạc sĩ cần hiểu bản quyền và cách đưa nhạc tới người nghe',
    hue: 34,
    glyph: '◉',
    coverImage: labelCover,
    preface: `
**Nick Sadler**, người Anh, đồng sáng lập Never Say Die Records và dựng thêm nhiều hãng đĩa nhạc điện tử, viết *The Label Machine* (Velocity Press, in lần đầu 2021, bản này đọc theo ấn bản 2025). Luận điểm của sách: nghệ sĩ ngày nay không cần "được ký", nhưng vẫn cần đủ những việc kinh doanh mà một hãng đĩa làm — phân phối, tiếp thị, PR, thu tiền bản quyền, chăm sóc người hâm mộ. Cách gọn nhất là vận hành sự nghiệp theo khuôn một hãng đĩa.

## Tinh thần của sách
Mỗi bài tóm lược một nhóm chương bằng lời của bộ bài, trích ngắn kèm số trang bản in; sách còn bản quyền nên không dịch nguyên văn và không in lại các mẫu hợp đồng, email. Sách viết cho Anh – Mỹ và nêu rất nhiều dịch vụ, mức phí "tại thời điểm viết": bộ bài giữ chúng như mốc tham khảo, ghi chú chỗ Việt Nam khác, và ghi rõ chỗ sách đã lỗi thời hoặc thiếu nguồn. Tác giả điều hành một nền tảng trả phí và nhắc tới nó nhiều lần — phần ấy được lược đi. Không phần nào thay cho tư vấn pháp lý.

## Cách đọc
1. Nghệ sĩ tự phát hành lần đầu: Bài 4 – 6 (bản quyền), rồi Phần III và IV theo thứ tự — chúng chính là một danh sách việc cần làm.
2. Người muốn mở hãng phát hành nhạc người khác: thêm Bài 10 (ngân sách), Bài 12 (hợp đồng) và Phần V.
3. Mỗi bài có **Câu hỏi và bài tập** — phần lớn là tính một con số hay soạn một văn bản cho chính dự án của bạn.
`,
    parts: [
      { title: 'Ngành nhạc', intro: 'Ai làm gì quanh một bản thu: nghệ sĩ, A&R, người quản lý, hãng đĩa, nhà phân phối, nhà xuất bản, tổ chức quản lý quyền, DJ, người hâm mộ; tiếp thị, PR, biểu diễn và đội ngũ chuyên môn.', chapters: [
        { slug: 'hang-dia-lo-trinh', focus: 'Sách nói gì, đọc thế nào, những giới hạn cần biết.' },
        { slug: 'hang-dia-nganh-nhac', focus: 'Các vai trong ngành; ba kiểu hãng đĩa; ba loại nhà phân phối.' },
        { slug: 'hang-dia-tiep-thi-va-bieu-dien', focus: 'Tiếp thị là kể chuyện; PR, plugging, pitching; đại lý đặt show, nhà tổ chức; thành công thực tế.' },
      ], exercises: ['Vẽ sơ đồ các bên quanh một bản phát hành của bạn ở Việt Nam, ghi ai thu tiền gì.'] },
      { title: 'Bản quyền âm nhạc', intro: 'Hai loại bản quyền, bốn dòng tiền, và những trường hợp đặc biệt: sync, cấp phép, YouTube, cover, sample.', chapters: [
        { slug: 'hang-dia-hai-loai-ban-quyen', focus: 'Tác phẩm và bản ghi; bốn bên; giấy phép hay sở hữu bản ghi; thời hạn.' },
        { slug: 'hang-dia-bon-dong-tien-ban-quyen', focus: 'Quyền liên quan, tiền cơ học, tiền biểu diễn; ai đăng ký gì.' },
        { slug: 'hang-dia-sync-cover-sample', focus: 'Phí sync thật, MFN; Content ID; giấy phép cover; sample và soundalike.' },
      ], exercises: ['Lập bảng mọi dòng tiền một bài hát bạn viết và tự thu có thể sinh ra, kèm tổ chức thu từng dòng.'] },
      { title: 'Dựng hãng', intro: 'Từ tư duy và mục tiêu tới tên hãng, kế hoạch kinh doanh, thương hiệu, nhà phân phối, ngân sách, email và công ty.', chapters: [
        { slug: 'hang-dia-tu-duy-va-muc-tieu', focus: 'Tư duy phát triển; SMART và hệ thống; Pomodoro.' },
        { slug: 'hang-dia-dung-nen-mong', focus: 'Tên, cây thư mục, kế hoạch kinh doanh, thương hiệu, logo, website.' },
        { slug: 'hang-dia-phan-phoi', focus: 'Bốn câu hỏi chọn nhà phân phối; kinh nghiệm thật; bảng nhà phân phối.' },
        { slug: 'hang-dia-ngan-sach-email-cong-ty', focus: 'Chi phí thu hồi và không thu hồi; chia ròng 50/50; chuỗi email; đăng ký công ty.' },
      ], exercises: ['Viết kế hoạch kinh doanh một trang và ngân sách cho ba bản phát hành đầu của một hãng tưởng tượng.'] },
      { title: 'Phát hành và tiếp thị', intro: 'Một bản phát hành từ đầu tới cuối: chuẩn bị, hợp đồng, tiếp thị, quảng cáo và playlist, rồi gom lại thành hệ thống 360°.', chapters: [
        { slug: 'hang-dia-chuan-bi-ban-phat-hanh', focus: 'Single – EP – album; bìa; lịch tám tuần; siêu dữ liệu và các mã.' },
        { slug: 'hang-dia-hop-dong', focus: 'Hợp đồng thu âm từng điều; bảng chia phần; hợp đồng remix.' },
        { slug: 'hang-dia-tiep-thi-phat-hanh', focus: 'Phễu người hâm mộ; tư liệu; thông cáo; EPK; DJ promo; blog; pre-save.' },
        { slug: 'hang-dia-quang-cao-va-spotify', focus: 'Quảng cáo Meta; playlist Spotify; ngày phát hành và sau đó.' },
        { slug: 'hang-dia-he-thong-360', focus: 'Tám thành phần; thang giá trị; cộng đồng; chỉ số.' },
      ], exercises: ['Lập trọn lịch tám tuần, thông cáo báo chí và kế hoạch quảng cáo cho một single của bạn.'] },
      { title: 'Khi hãng trưởng thành', intro: 'Sau mười bản phát hành: kế toán bản quyền, hàng lưu niệm, sample, tuyển tập, xuất bản, quản lý nghệ sĩ, biểu diễn.', chapters: [
        { slug: 'hang-dia-truong-thanh', focus: 'Kỳ kế toán; đĩa than; công thức ứng trước tuyển tập; giao từng bài; hợp đồng quản lý; đêm của hãng.' },
      ], exercises: ['Chọn hai nguồn thu mới cho một hãng đã có mười bản phát hành và tính thử chi phí, lợi nhuận.'] },
    ],
  },
  {
    id: 'marketing-diy',
    title: 'Marketing Âm Nhạc Cho Nghệ Sĩ Tự Lập',
    volume: 'Bobby Borg',
    subtitle: 'Đọc theo Music Marketing for the DIY Musician (bản 2, 2020): tự lập một kế hoạch marketing trọn vẹn với ít tiền — tầm nhìn, SWOT, người hâm mộ, đối thủ, thử nghiệm, mục tiêu SMART; thương hiệu, sản phẩm, giá; phân phối; báo chí, mạng xã hội, truyền miệng, radio, tài trợ, bán hàng; đo lường, lập kế hoạch, thực thi, tương lai.',
    author: 'Lamar',
    audience: 'Ca sĩ, ban nhạc, nhạc sĩ, nhà sản xuất, nhạc công tự do và giáo viên âm nhạc muốn tự quảng bá công việc của mình một cách có phương pháp',
    hue: 12,
    glyph: '✦',
    coverImage: borgCover,
    preface: `
**Bobby Borg**, tay trống từng thu âm và lưu diễn với hãng lớn rồi trở thành giảng viên kinh doanh âm nhạc ở Musicians Institute và UCLA Extension, viết *Music Marketing for the DIY Musician* (Rowman & Littlefield, bản 2 năm 2020). Sách coi nghệ sĩ là một công ty và người hâm mộ là khách hàng, rồi dắt người đọc qua toàn bộ quy trình marketing mà các doanh nghiệp vẫn dùng — nhưng với ngân sách gần như bằng không — để cuối cùng có trong tay một bản kế hoạch marketing một năm.

## Tinh thần của sách
Mỗi bài tóm lược một chương bằng lời của bộ bài, trích ngắn kèm số trang bản in; sách còn bản quyền nên không dịch nguyên văn và không in lại các mẫu điền, bốn bản kế hoạch mẫu hay danh mục dịch vụ. Sách viết cho nước Mỹ năm 2019 – 2020: bộ bài giữ các ví dụ như mốc tham khảo, ghi chú chỗ Việt Nam khác, ghi rõ dịch vụ đã đóng hay đổi tên, câu trích và số liệu chưa đối chiếu được, và chỗ người được phỏng vấn đang giới thiệu sản phẩm của chính họ. Không phần nào thay cho tư vấn pháp lý hay thuế.

## Cách đọc
1. Đọc theo thứ tự: mỗi chương là một bước, và mỗi bài kết bằng **Câu hỏi và bài tập** — làm hết là bạn đã có đủ phần của bản kế hoạch.
2. Nếu đang cần quảng bá gấp một buổi diễn hay một đĩa đơn: đọc Bài 1, rồi Phần IV (quảng bá), rồi quay lại từ đầu.
3. Giáo viên âm nhạc: các ví dụ về học trò ở Bài 18 (tỷ lệ giữ chân), Bài 16 (tài trợ cho giáo viên đông học trò) và Bài 17 (lời chào 20 giây) dùng được ngay.
`,
    parts: [
      { title: 'Nghiên cứu và mục tiêu', intro: 'Trước khi quảng bá bất cứ thứ gì: biết mình muốn đi đâu, thị trường cần gì, người hâm mộ là ai, đối thủ làm gì, sản phẩm có được đón nhận không, và năm nay phải đạt con số nào.', chapters: [
        { slug: 'marketing-diy-lo-trinh', focus: 'Sách nói gì, đọc thế nào, những giới hạn cần biết.' },
        { slug: 'marketing-diy-tong-quan', focus: 'Quy trình mười bước; hỗn hợp marketing; sáu điều cần nhớ.' },
        { slug: 'marketing-diy-tam-nhin', focus: 'Tầm nhìn bảy – mười năm; loại "công ty"; câu hỏi của Levitt.' },
        { slug: 'marketing-diy-swot', focus: 'Cơ hội, điểm mạnh, điểm yếu, đe doạ; đoạn kết luận.' },
        { slug: 'marketing-diy-khach-hang', focus: 'Năm chiều phân khúc; chân dung người hâm mộ; tìm dữ liệu rẻ.' },
        { slug: 'marketing-diy-doi-thu', focus: 'Năm lực lượng của Porter; ma trận đối thủ; lợi thế cạnh tranh.' },
        { slug: 'marketing-diy-thu-nghiem', focus: 'Bản mẫu rẻ; khảo sát, quan sát, nhóm tập trung; chất lượng dữ liệu.' },
        { slug: 'marketing-diy-muc-tieu-smart', focus: 'Cụ thể, đo được, khả thi, có lộ trình, một năm.' },
      ], exercises: ['Viết đoạn tầm nhìn, bảng SWOT, chân dung người hâm mộ và đoạn mục tiêu SMART cho chính bạn — bốn trang đầu của bản kế hoạch.', 'Lập ma trận cho hai đối thủ địa phương và hai đối thủ toàn quốc.'] },
      { title: 'Thương hiệu, sản phẩm, giá', intro: 'Biến nghiên cứu thành một thương hiệu nhất quán, những sản phẩm hoàn chỉnh kèm chính sách chăm sóc người hâm mộ, và một chiến lược giá vừa có lãi vừa hợp hình ảnh.', chapters: [
        { slug: 'marketing-diy-thuong-hieu-cong-ty', focus: 'Tên, logo, khẩu hiệu, cá tính, cách cư xử, định vị.' },
        { slug: 'marketing-diy-thuong-hieu-san-pham', focus: 'Ba cấu trúc thương hiệu; thiết kế; định dạng phát hành; định vị sản phẩm.' },
        { slug: 'marketing-diy-san-pham', focus: 'Tự làm hay thuê ngoài; đĩa vật lý; chăm sóc người hâm mộ; tính năng – lợi ích.' },
        { slug: 'marketing-diy-dinh-gia', focus: 'Mười lăm cách định giá; biên lợi nhuận, ROI, hoà vốn.' },
      ], exercises: ['Lập bảng tính năng – lợi ích cho ba sản phẩm và tính điểm hoà vốn cho sản phẩm đắt nhất.'] },
      { title: 'Phân phối', intro: 'Đưa buổi diễn, bản thu, hàng lưu niệm và bài hát tới đúng nơi người hâm mộ — và những người dùng nhạc — tìm thấy.', chapters: [
        { slug: 'marketing-diy-phan-phoi-bieu-dien-va-ban-thu', focus: 'Đặt show; quầy hàng; nhà phân phối số; mười bước vào playlist.' },
        { slug: 'marketing-diy-phan-phoi-hang-luu-niem-va-cap-phep', focus: 'Hàng lưu niệm; mười đường cấp phép cho phim, truyền hình, trò chơi.' },
      ], exercises: ['Lập danh sách mười địa điểm diễn (ba địa điểm "thay thế") và ba cơ hội cấp phép ở nơi bạn sống.'] },
      { title: 'Quảng bá', intro: 'Bốn chương về cách nói cho người ta biết: báo chí và quảng cáo; internet, truyền miệng, du kích; radio và tài trợ; tiếp thị trực tiếp, bán hàng trực diện, khuyến mãi — phối thành một chương trình tích hợp.', chapters: [
        { slug: 'marketing-diy-bao-chi-va-quang-cao', focus: 'AIDA; hồ sơ báo chí; thông cáo; khủng hoảng; quảng cáo trả tiền.' },
        { slug: 'marketing-diy-internet-truyen-mieng-du-kich', focus: 'Website, mạng xã hội, email, video; truyền miệng; du kích.' },
        { slug: 'marketing-diy-radio-va-tai-tro', focus: 'Sáu loại đài; theo sau; tài trợ, endorsement, bảy bước tiếp cận.' },
        { slug: 'marketing-diy-ban-hang-truc-tiep-va-khuyen-mai', focus: 'Thư, điện thoại, tin nhắn; lời chào 20 giây; Cialdini; khuyến mãi.' },
      ], exercises: ['Lập kế hoạch quảng bá sáu tuần cho một buổi diễn, dùng ít nhất bốn hình thức trong bốn chương.'] },
      { title: 'Đo lường, lập kế hoạch, thực thi', intro: 'Đo xem cái gì có tác dụng, đóng mọi phần thành bản kế hoạch có chi phí và lịch, rồi làm cho xong — và tiếp tục học.', chapters: [
        { slug: 'marketing-diy-do-luong', focus: 'Mã theo dõi; phiếu hiệu quả quảng bá; bảng chỉ số.' },
        { slug: 'marketing-diy-lap-ke-hoach', focus: 'Tóm tắt điều hành; bảng phân bổ chi phí; lịch theo quý; bốn kế hoạch mẫu.' },
        { slug: 'marketing-diy-thuc-thi', focus: 'Có tiền trước; tự làm; chọn người; giao việc; biết ơn.' },
        { slug: 'marketing-diy-hoc-tiep', focus: 'Hai mươi cách giữ "cơ bắp marketing".' },
        { slug: 'marketing-diy-tuong-lai', focus: 'Playlist, dữ liệu, AI, cấp phép — dự báo tới 2025 và đối chiếu thực tế.' },
      ], exercises: ['Ghép mọi phần đã viết thành bản kế hoạch marketing một năm, có tóm tắt điều hành, bảng chi phí và lịch theo quý.'] },
    ],
  },
  {
    id: 'am-nhac-viet-nam',
    title: 'Âm Nhạc Việt Nam',
    volume: 'Lịch sử · Con người · Di sản',
    subtitle: 'Toàn cảnh âm nhạc Việt Nam từ trống đồng tới V-pop: các thời kỳ, lý thuyết cổ truyền, dân ca và tín ngưỡng, ca trù – tài tử – chèo – tuồng – cải lương, nhạc khí, tân nhạc và hai miền 1945 – 1975, âm nhạc sau 1975, chân dung nhạc sĩ, thực hành và nghiên cứu.',
    author: 'Lamar',
    audience: 'Sinh viên nhạc viện học phần Âm nhạc Việt Nam, giáo viên âm nhạc, người chơi đàn muốn hiểu và dùng chất liệu Việt, bạn đọc yêu âm nhạc dân tộc',
    hue: 15,
    glyph: '❀',
    coverImage: vietnamCover,
    preface: `
Âm nhạc Việt Nam thường được kể theo hai cách rời nhau: một bên là **nhạc cổ truyền** — dân ca, nhạc cung đình, sân khấu, nhạc khí — thuộc về dân tộc nhạc học; bên kia là **tân nhạc** và âm nhạc hàn lâm từ thập niên 1930, thuộc về lịch sử âm nhạc. Cuốn sách này đặt hai mạch ấy trong cùng một trình tự: đi từ những hiện vật cổ nhất, qua hệ thống âm luật và các thể loại truyền thống, tới cuộc gặp gỡ với âm nhạc phương Tây, hai con đường của hai miền trong chiến tranh, và đời sống âm nhạc hôm nay.

## Tinh thần của sách
- **Phân biệt chứng cứ và truyền thuyết.** Lịch sử âm nhạc Việt Nam có nhiều mốc "khởi đầu" là quy ước hay giai thoại (tổ nghề chèo, nguồn gốc đàn bầu, năm ra đời cải lương…). Mỗi bài nói rõ điều gì có sử liệu, điều gì còn tranh cãi, điều gì chỉ là truyền thuyết; Phần XII dành riêng một bài để phân định giai thoại.
- **Ghi nguồn và ghi chỗ lệch.** Mỗi bài có tài liệu tham khảo ở cuối. Khi các nguồn ghi năm, tên, số liệu khác nhau, bài nêu cả hai và nói rõ chưa thống nhất, thay vì chọn một con số cho gọn. Những dữ kiện chỉ có trong giáo trình đại học mà chưa tìm được nguồn công khai được ghi "theo giáo trình".
- **Hai miền, nhiều cách nhìn.** Âm nhạc 1954 – 1975 được trình bày ở cả miền Bắc và miền Nam; khi một nguồn mang ngôn ngữ đánh giá của thời đại, bài thuật đúng và chỉ ra đó là quan điểm của nguồn.
- **Nghe được và chơi được.** Lý thuyết cổ truyền đi kèm thực hành: hơi, lòng bản, ngũ cung, cách hoà âm cho dân ca trên piano, cách đưa chất liệu Việt vào sáng tác.

## Cấu trúc
Mười hai phần đi từ tổng quan tới chuyên sâu:
1. **Phần I – II:** bản đồ, các thời kỳ, âm nhạc cổ – trung đại và thời Nguyễn.
2. **Phần III:** lý thuyết âm nhạc cổ truyền — tên âm, hơi, điệu, nhịp, lòng bản, quan hệ với thanh điệu tiếng Việt.
3. **Phần IV – V:** dân ca, âm nhạc tín ngưỡng – tôn giáo – các dân tộc; nhạc thính phòng truyền thống và sân khấu.
4. **Phần VI:** nhạc khí, từ đàn bầu, đàn tranh tới cồng chiêng và đàn đá.
5. **Phần VII – IX:** tân nhạc từ những tiền đề cuối thế kỷ XIX, hai miền 1945 – 1975, âm nhạc sau 1975.
6. **Phần X – XI:** chân dung nhạc sĩ, xếp theo năm sinh.
7. **Phần XII:** thực hành, sáng tác, nghiên cứu, và đề cương ôn tập theo giáo trình đại học.

## Cách đọc
1. **Sinh viên ôn thi học phần Âm nhạc Việt Nam (cuối thế kỷ XIX – 1975):** bắt đầu từ bài đề cương ở cuối Phần XII — bảng tám câu hỏi thi dẫn thẳng tới bài trả lời — rồi đọc Phần V (sân khấu), VII và VIII.
2. **Người học đàn và sáng tác:** Phần III, chương nhạc khí của nhạc cụ mình quan tâm ở Phần VI, rồi các bài thực hành ở Phần XII.
3. **Bạn đọc muốn có cái nhìn toàn cảnh:** đọc theo thứ tự; mỗi bài có **Câu hỏi ôn tập**, mỗi phần kết thúc bằng bài tập tổng hợp.
`,
    parts: [
      { title: 'Nhập môn: bản đồ và các thời kỳ', intro: 'Trước khi đi vào từng thể loại, phần này vẽ bản đồ toàn cảnh: âm nhạc Việt Nam gồm những gì, chia thời kỳ thế nào, các mốc nào có sử liệu, và đặc trưng chung của nhạc truyền thống.', chapters: [
        { slug: 'am-nhac-viet-nam', focus: 'Bản đồ toàn mục: thời kỳ, thể loại, di sản, nhạc sĩ, lý thuyết, nghiên cứu.' },
        { slug: 'cac-thoi-ky-am-nhac-viet-nam', focus: 'Sáu thời kỳ từ trống đồng tới V-pop; mỗi mốc ghi rõ mức tin cậy.' },
        { slug: 'lich-su-am-nhac-viet-nam', focus: 'Các mốc lịch sử theo nguồn: cung đình Lý – Lê – Nguyễn, sân khấu, tân nhạc, nhạc viện.' },
        { slug: 'the-loai-am-nhac-viet-nam', focus: 'Bản đồ thể loại và bảng di sản UNESCO.' },
        { slug: 'am-nhac-truyen-thong-viet-nam', focus: 'Thang năm âm hò – xự – xang – xê – cống, cao độ không bình quân, nhấn – rung – luyến.' },
      ], exercises: ['Vẽ một dòng thời gian khổ A4 với sáu thời kỳ; mỗi thời kỳ ghi hai mốc có sử liệu và một mốc chỉ là truyền thuyết.'] },
      { title: 'Âm nhạc cổ – trung đại và thời Nguyễn', intro: 'Từ hiện vật khảo cổ tới nhạc cung đình: những gì ta thực sự biết về âm nhạc trước thế kỷ XX, và nhã nhạc — di sản đầu tiên của Việt Nam được UNESCO công nhận.', chapters: [
        { slug: 'am-nhac-co-trung-dai-viet-nam', focus: 'Trống đồng, đàn đá; ảnh hưởng Chăm thời Lý; cuộc tranh luận Nguyễn Trãi – Lương Đăng thời Lê sơ.' },
        { slug: 'am-nhac-thoi-nguyen', focus: 'Nhã nhạc được thể chế hoá; ca Huế; đờn ca tài tử phương Nam cuối thế kỷ XIX.' },
        { slug: 'ca-hue-nha-nhac', focus: 'Nhã nhạc (UNESCO 2003/2008), ca Huế với điệu Bắc và điệu Nam.' },
      ], exercises: ['Viết một trang trả lời: vì sao lịch sử âm nhạc Việt Nam trước thế kỷ XV chủ yếu dựa vào hiện vật và sử liệu gián tiếp? Nêu ba nguồn cụ thể.'] },
      { title: 'Lý thuyết âm nhạc cổ truyền', intro: 'Ngôn ngữ âm nhạc của nhạc truyền thống: tên âm, hơi, điệu, nhịp; giai điệu khung và nghệ thuật tô điểm; và mối quan hệ giữa giai điệu với thanh điệu tiếng Việt.', chapters: [
        { slug: 'ly-thuyet-am-nhac-co-truyen-viet-nam', focus: 'Hò – xự – xang, hơi, điệu, nhịp; âm già – non; giai điệu khung.' },
        { slug: 'am-giai-ngu-cung', focus: 'Âm giai năm âm không nửa cung — nền chung của nhạc dân gian.' },
        { slug: 'hoi-trong-nhac-tai-tu-cai-luong', focus: 'Điệu Bắc (Bắc, Nhạc, Quảng), điệu Nam (Xuân, Ai, Đảo) và Oán.' },
        { slug: 'long-ban-va-ky-thuat-to-diem', focus: 'Lòng bản, chân phương, hoa lá; các kỹ thuật nhấn, rung, mổ, vuốt.' },
        { slug: 'am-nhac-va-ngon-ngu', focus: 'Âm nhạc và ngôn ngữ; thanh điệu tiếng Việt và giai điệu.' },
      ], exercises: ['Chọn một câu vọng cổ hoặc một bài lý: ghi lòng bản bằng tên hò – xự – xang và bằng nốt, rồi đánh dấu những âm được nhấn, rung.'] },
      { title: 'Dân ca, tín ngưỡng và âm nhạc các dân tộc', intro: 'Âm nhạc gắn với đời sống: hò, lý, ví, quan họ, hát ru; âm nhạc trong thờ cúng và tôn giáo; tiếng nói của các dân tộc thiểu số.', chapters: [
        { slug: 'dan-ca-viet-nam', focus: 'Hò, lý, ví giặm, bài chòi, hát xẩm theo vùng.' },
        { slug: 'quan-ho', focus: 'Hát đối đáp liền anh – liền chị; UNESCO 2009; 49 làng gốc.' },
        { slug: 'hat-ru', focus: 'Hát ru ba miền trên nền ca dao lục bát.' },
        { slug: 'hat-xoan-hat-van-then', focus: 'Hát xoan, hát văn thờ Mẫu, then Tày – Nùng – Thái.' },
        { slug: 'am-nhac-ton-giao-va-dan-toc-viet-nam', focus: 'Nhạc lễ Phật giáo, thánh ca Công giáo, nhạc các dân tộc thiểu số.' },
        { slug: 'binh-ca-va-organ-o-viet-nam', focus: 'Bình ca Gregorian và đàn organ trong Công giáo Việt Nam.' },
      ], exercises: ['Lập bảng so sánh ba lối hát dân gian (ví dụ quan họ, ví giặm, hò Huế): hoàn cảnh hát, hình thức đối đáp, điệu thức, nhịp.'] },
      { title: 'Nhạc thính phòng truyền thống và sân khấu', intro: 'Ca trù và đờn ca tài tử — hai lối thính phòng của hai miền; chèo, tuồng, cải lương — ba dòng sân khấu và cuộc cải cách của chúng đầu thế kỷ XX.', chapters: [
        { slug: 'ca-tru', focus: 'Đào nương, kép đàn, quan viên; UNESCO khẩn cấp 2009.' },
        { slug: 'am-nhac-ca-tru', focus: 'Thể cách (bắc phản, mưỡu, hát nói…), khổ phách, trống chầu.' },
        { slug: 'don-ca-tai-tu', focus: 'Ứng tác trên giai điệu khung; 20 bài chính, 72 bài cổ; UNESCO 2013.' },
        { slug: 'cheo', focus: 'Sân khấu sân đình đồng bằng Bắc Bộ; truyền thuyết tổ nghề và chứng cứ.' },
        { slug: 'tuong', focus: 'Sân khấu ước lệ; nguồn gốc chưa rõ.' },
        { slug: 'lan-dieu-cheo-va-tuong', focus: 'Trên 200 làn điệu chèo; nói lối, hát nam, hát khách của tuồng.' },
        { slug: 'cai-luong', focus: 'Cải lương trên nền tài tử; vọng cổ từ Dạ cổ hoài lang.' },
        { slug: 'san-khau-cai-cach-dau-the-ky-xx', focus: 'Chèo văn minh, chèo cải lương (Nguyễn Đình Nghị), tuồng cải cách; tranh luận năm ra đời cải lương.' },
      ], exercises: ['So sánh chèo, tuồng, cải lương ở năm mặt: vùng, nguồn gốc, dàn nhạc, làn điệu chính, cách diễn — và nêu biến đổi của mỗi dòng khi lên sân khấu thành thị.'] },
      { title: 'Nhạc khí', intro: 'Nhạc cụ truyền thống theo bốn lớp Hornbostel – Sachs: đàn dây gảy và kéo, nhạc cụ hơi, nhạc cụ gõ, cùng nhạc cụ Tây Nguyên và miền núi. Mỗi bài nói cấu tạo, kỹ thuật, vai trò trong các dàn nhạc và tách truyền thuyết khỏi sử liệu.', chapters: [
        { slug: 'nhac-cu-viet-nam', focus: 'Bản đồ nhạc cụ theo bốn lớp và theo thể loại.' },
        { slug: 'dan-bau', focus: 'Đàn một dây, bồi âm, cần nắn cao độ; mốc văn bản 1770.' },
        { slug: 'dan-tranh', focus: '16 dây, con nhạn, móng gảy; tay trái nhấn – rung – vuốt.' },
        { slug: 'dan-nguyet', focus: 'Thân tròn, 10 phím cao ngũ cung; nhạc cụ chính của hát văn.' },
        { slug: 'dan-nhi', focus: 'Đàn hai dây kéo vĩ; cách lên dây theo điệu Bắc, Nam, chèo.' },
        { slug: 'dan-day', focus: 'Đàn ba dây cần dài gắn với ca trù.' },
        { slug: 'dan-ty-ba-tam-sen', focus: 'Tỳ bà, đàn tam, đàn sến.' },
        { slug: 'dan-doan-dan-tu', focus: 'Gỡ rối tên gọi đàn đoản và đàn tứ.' },
        { slug: 'dan-tinh', focus: 'Đàn bầu khô của người Tày, Nùng trong nghi lễ Then.' },
        { slug: 'sao-truc', focus: 'Sáo ngang sáu lỗ; sáo 10 lỗ của Đinh Thìn và Ngô Nam.' },
        { slug: 'ken-bau', focus: 'Kèn dăm kép; dàn nhạc tuồng và nhạc cung đình Huế.' },
        { slug: 'trong-viet-nam', focus: 'Trống cái, trống chầu, trống cơm, trống tuồng; trống Chăm.' },
        { slug: 'nhac-cu-go-nghi-le-viet-nam', focus: 'Sênh tiền, mõ, chuông, thanh la, khánh.' },
        { slug: 'cong-chieng', focus: 'Không gian văn hoá cồng chiêng Tây Nguyên (UNESCO 2005/2008).' },
        { slug: 'dan-da', focus: 'Bộ đàn đá Ndut Liêng Krak (1949) và cuộc tranh luận.' },
        { slug: 'nhac-cu-tay-nguyen-va-mien-nui', focus: "Đinh Goong, k'ni, nhạc cụ ống tre; đàn môi, kèn lá miền núi phía Bắc." },
      ], exercises: ['Chọn một dàn nhạc truyền thống (ca trù, tài tử, chèo, tuồng hoặc nhã nhạc): kể tên các nhạc cụ, xếp chúng theo bốn lớp Hornbostel – Sachs và nêu vai trò của từng cây trong dàn.'] },
      { title: 'Thời Pháp thuộc và sự ra đời của tân nhạc', intro: 'Kèn Tây, thánh ca, nhà hát, đĩa hát; những bài ta theo điệu Tây; phong trào cải cách năm 1938 và các nhóm sáng tác đầu tiên; ba dòng ca khúc trước 1945.', chapters: [
        { slug: 'am-nhac-thoi-phap-thuoc', focus: 'Nhà thờ, quân nhạc, ghi âm từ 1900; mốc 1938 của tân nhạc.' },
        { slug: 'lich-su-tan-nhac-viet-nam', focus: 'Phân kỳ tân nhạc, lộ trình đọc và nguồn.' },
        { slug: 'tien-de-tan-nhac', focus: 'Tiền đề 1861 – 1937: kèn Tây, thánh ca, nhà hát, đĩa hát.' },
        { slug: 'nhac-vien-vien-dong', focus: 'Nhạc viện Viễn Đông ở Hà Nội (1927 – 1930).' },
        { slug: 'bai-ta-theo-dieu-tay', focus: 'Lời Việt cho nhạc Pháp, thập niên 1920 – 1930.' },
        { slug: 'nhac-cai-cach-1938', focus: 'Nguyễn Văn Tuyên và báo Ngày Nay.' },
        { slug: 'nhom-sang-tac-tan-nhac-dau-tien', focus: 'Myosotis, Tricéa, Đồng Vọng, Tổng hội Sinh viên.' },
        { slug: 'tan-nhac-viet-nam', focus: 'Ca khúc theo lối phương Tây; các giai đoạn và cách gọi các dòng nhạc.' },
        { slug: 'ba-dong-ca-khuc-1930-1945', focus: 'Hùng ca yêu nước, lãng mạn, cách mạng.' },
        { slug: 'nhac-tien-chien', focus: 'Tên gọi về sau cho ca khúc lãng mạn cuối thập niên 1930 – 1947.' },
      ], exercises: ['Viết một bài khoảng 800 chữ: "Tân nhạc ra đời năm nào?" — trình bày các mốc 1927, 1934, 1938 và lập luận cho cách xác định của bạn, có dẫn nguồn.'] },
      { title: 'Âm nhạc 1945 – 1975: hai miền, hai con đường', intro: 'Ca khúc kháng chiến và các thiết chế đầu tiên; ở miền Bắc, trường – hội – viện – đoàn và các thể loại lớn (ca kịch, nhạc kịch, vũ kịch, khí nhạc); ở miền Nam, thị trường ca khúc, nhạc vàng, nhạc Trịnh, du ca, nhạc trẻ.', chapters: [
        { slug: 'am-nhac-viet-nam-1945-1975', focus: 'Tổng quan hai miền: quốc ca, hai trường âm nhạc, giao hưởng và opera đầu tiên.' },
        { slug: 'tan-nhac-1945-1954', focus: 'Tân nhạc ở chiến khu và đô thị.' },
        { slug: 'the-loai-ca-khuc-1945-1954', focus: 'Đề cương văn hoá 1943, hội nghị 1948; bảy thể loại ca khúc.' },
        { slug: 'nhac-cach-mang', focus: 'Ca khúc cách mạng từ thập niên 1940; khái niệm "nhạc đỏ".' },
        { slug: 'dao-tao-va-nghien-cuu-am-nhac-1945-1975', focus: 'Trường, hội, viện, đoàn và công tác sưu tầm ở hai miền.' },
        { slug: 'tan-nhac-mien-bac-1954-1975', focus: 'Thiết chế, ca khúc và nhạc hàn lâm miền Bắc.' },
        { slug: 'ca-kich-nhac-kich-vu-kich-1954-1975', focus: 'Ca cảnh, ca kịch; Cô Sao; Tấm Cám, Ngọn lửa Nghệ Tĩnh.' },
        { slug: 'khi-nhac-thinh-phong-giao-huong-1954-1975', focus: 'Năm khác biệt với thính phòng cổ truyền; các tác phẩm mốc.' },
        { slug: 'tan-nhac-mien-nam-1954-1975', focus: 'Thị trường, các dòng nhạc, du ca, Hát cho đồng bào tôi nghe.' },
        { slug: 'nhac-vang-bolero', focus: 'Nhạc vàng và bolero Việt hoá.' },
        { slug: 'nhac-trinh', focus: 'Trịnh Công Sơn: tình ca, ca khúc phản chiến, kiểm duyệt ở hai phía.' },
        { slug: 'nhac-tre-rock-sai-gon', focus: 'CBC, Phượng Hoàng, đại nhạc hội nhạc trẻ.' },
      ], exercises: ['Lập bảng song song miền Bắc – miền Nam 1954 – 1975 ở năm mục: thiết chế đào tạo, thể loại chính, nơi biểu diễn, phương tiện phổ biến, tác giả tiêu biểu.'] },
      { title: 'Âm nhạc sau 1975', intro: 'Cấm đoán và nới lỏng, nhạc hải ngoại, Đổi mới, V-pop và rap; nhạc hàn lâm và piano; bản quyền và di sản phi vật thể.', chapters: [
        { slug: 'am-nhac-viet-nam-sau-1975', focus: 'Cấm và cấp phép, Paris By Night, Làn Sóng Xanh, V-pop.' },
        { slug: 'nhac-hai-ngoai', focus: 'Thúy Nga, Asia; nhạc hải ngoại trở về trong nước.' },
        { slug: 'vpop-rap-viet', focus: 'Vinahouse, rap Việt, Đen Vâu, Suboi.' },
        { slug: 'nhac-co-dien-viet-nam', focus: 'Giao hưởng, opera, dàn nhạc, piano Việt Nam.' },
        { slug: 'piano-viet-nam', focus: 'Âm nhạc piano Việt Nam và chất liệu dân gian.' },
        { slug: 'ban-quyen-am-nhac-viet-nam', focus: 'VCPMC; các vụ tranh chấp đã có phán quyết.' },
        { slug: 'di-san-phi-vat-the-va-am-nhac', focus: 'Công ước UNESCO 2003 và các di sản âm nhạc Việt Nam.' },
      ], exercises: ['Chọn một di sản âm nhạc được UNESCO ghi danh: tóm tắt hồ sơ, tình trạng thực hành hôm nay và một phê phán về việc "di sản hoá".'] },
      { title: 'Chân dung nhạc sĩ (I): thế hệ tiên phong và kháng chiến', intro: 'Những nhạc sĩ sinh trước năm 1930 — người mở đường tân nhạc, người viết hùng ca, tình ca, ca khúc kháng chiến và những tác phẩm hàn lâm đầu tiên. Xếp theo năm sinh.', chapters: [
        { slug: 'nhac-si-viet-nam', focus: 'Danh mục nhạc sĩ theo thời kỳ, năm sinh – mất, tác phẩm đã kiểm chứng.' },
        { slug: 'nguyen-van-tuyen', focus: 'Kiếp hoa (1937); người mở đầu phong trào nhạc cải cách.' },
        { slug: 'dinh-nhu', focus: 'Cùng nhau đi hồng binh (1930 – 1931).' },
        { slug: 'nguyen-xuan-khoat', focus: 'Xuân Thu nhã tập; Chủ tịch đầu tiên của Hội Nhạc sĩ Việt Nam.' },
        { slug: 'le-thuong', focus: 'Bản đàn xuân, Tiếng đàn đêm khuya, trường ca Hòn vọng phu.' },
        { slug: 'van-chung', focus: 'Tiếng sáo chăn trâu (1935); tân nhạc thời đầu.' },
        { slug: 'duong-thieu-tuoc', focus: 'Nhóm Myosotis; Tâm hồn anh tìm em (1936).' },
        { slug: 'tham-oanh', focus: 'Nhóm Myosotis; Khúc yêu đương trên Ngày Nay (1938).' },
        { slug: 'dang-the-phong', focus: 'Ba bài thu: Đêm thu, Con thuyền không bến, Giọt mưa thu.' },
        { slug: 'nguyen-van-thuong', focus: 'Đêm đông (1939); nhạc vũ kịch Tấm Cám.' },
        { slug: 'hoang-quy', focus: 'Nhóm Đồng Vọng; Cô láng giềng, Trên sông Bạch Đằng, Cảm tử quân.' },
        { slug: 'luu-huu-phuoc', focus: 'Lên đàng, Tiếng gọi thanh niên, Giải phóng miền Nam.' },
        { slug: 'pham-duy', focus: 'Hơn 1.000 bài từ kháng chiến tới hải ngoại; tác giả Musics of Vietnam.' },
        { slug: 'do-nhuan', focus: 'Du kích sông Thao, Việt Nam quê hương tôi; opera Cô Sao.' },
        { slug: 'hoang-trong', focus: '"Vua tango": ban Thiên Thai, Phút chia ly.' },
        { slug: 'van-cao', focus: 'Thiên Thai, Tiến quân ca, Trường ca Sông Lô.' },
        { slug: 'doan-chuan', focus: '"Nhạc sĩ của mùa thu Hà Nội".' },
        { slug: 'hoang-viet', focus: 'Nhạc rừng, Lá xanh; giao hưởng Quê hương.' },
        { slug: 'hoang-thi-tho', focus: 'Hơn 500 bài: tình ca, ca khúc quê hương, trường ca, nhạc kịch.' },
      ], exercises: ['Chọn hai nhạc sĩ cùng thế hệ nhưng khác con đường (ví dụ Văn Cao và Phạm Duy, hoặc Đỗ Nhuận và Hoàng Thi Thơ): so sánh tiểu sử, thể loại, phong cách trong một trang.'] },
      { title: 'Chân dung nhạc sĩ (II): từ sau 1930 tới hôm nay', intro: 'Những nhạc sĩ sinh từ năm 1930 — ca khúc thời chiến và thời bình, nhạc hàn lâm trong nước và hải ngoại, rock và V-pop. Xếp theo năm sinh.', chapters: [
        { slug: 'pham-tuyen', focus: 'Khoảng 700 bài; Như có Bác Hồ trong ngày vui đại thắng; ca khúc thiếu nhi.' },
        { slug: 'ton-that-tiet', focus: 'Học với Jolivet ở Paris; Kiêm Ái; nhạc phim Trần Anh Hùng.' },
        { slug: 'y-van', focus: 'Lòng mẹ (1952); ca khúc nhịp disco, twist, cha-cha-cha ở Sài Gòn.' },
        { slug: 'hong-dang', focus: 'Hoa sữa, Biển hát chiều nay; hơn 70 nhạc phim.' },
        { slug: 'nguyen-tai-tue', focus: 'Xa khơi, Tiếng hát giữa rừng Pác Bó.' },
        { slug: 'nguyen-thien-dao', focus: 'Học với Messiaen; nhạc đương đại ở Pháp.' },
        { slug: 'nguyen-anh-9', focus: 'Không, Buồn ơi chào mi, Tình yêu đến không giã từ.' },
        { slug: 'tu-cong-phung', focus: 'Bây giờ tháng mấy (1963); khoảng 200 tình ca.' },
        { slug: 'nguyen-cuong', focus: '"Gã cao bồi phố Hàng Bạc".' },
        { slug: 'pho-duc-phuong', focus: 'Chảy đi sông ơi, Trên đỉnh Phù Vân; giám đốc đầu tiên của VCPMC.' },
        { slug: 'tran-tien', focus: 'Giọng sáng tác thời Đổi mới: Mặt trời bé con, Giấc mơ Chapi.' },
        { slug: 'phu-quang', focus: 'Hơn 600 bài; Em ơi Hà Nội phố.' },
        { slug: 'dang-huu-phuc', focus: 'Nhạc phim Mùa ổi; tác phẩm piano.' },
        { slug: 'tran-lap', focus: 'Rock Việt: Bức Tường.' },
        { slug: 'son-tung-m-tp', focus: 'V-pop thời mạng xã hội.' },
      ], exercises: ['Chọn một ca khúc sau 1975 dùng chất liệu dân ca: chỉ ra chất liệu gốc (điệu thức, làn điệu, nhạc cụ) và cách nhạc sĩ biến đổi nó.'] },
      { title: 'Thực hành, sáng tác, nghiên cứu và ôn tập', intro: 'Đưa kiến thức vào đôi tay: hoà âm cho dân ca, các điệu đệm ca khúc Việt, đặt lời tiếng Việt, sáng tác với chất liệu Việt. Rồi các nguồn để đọc tiếp, bảng phân định giai thoại, và đề cương ôn tập theo giáo trình đại học.', chapters: [
        { slug: 'hoa-am-cho-giai-dieu-ngu-cung', focus: 'Hoà âm giữ màu ngũ cung: âm nền, quãng 5 song song, hợp âm 6 và 7 thứ.' },
        { slug: 'dem-dieu-viet-nam', focus: 'Bolero, rumba, slow, valse, boston, tango… — nhịp, tốc độ, cách đệm.' },
        { slug: 'viet-cho-loi-ca', focus: 'Phổ nhạc cho lời: nhấn, nhịp, nguyên âm, thanh điệu tiếng Việt.' },
        { slug: 'sang-tac-voi-chat-lieu-viet', focus: 'Ba cách dùng dân ca theo Bartók; các lớp chất liệu Việt.' },
        { slug: 'nghien-cuu-am-nhac-viet-nam', focus: 'Trần Văn Khê, Tô Ngọc Thanh, Tô Vũ, Phạm Duy, Gibbs, Norton…' },
        { slug: 'tu-lieu-lich-su-tan-nhac', focus: 'Báo chí, hồi ký, sách tổng thuật, đĩa hát và nghiên cứu.' },
        { slug: 'giai-thoai-am-nhac-viet-nam', focus: 'Truyền thuyết nguồn gốc và chuyện bài hát — phán định từng mục.' },
        { slug: 'am-nhac-viet-nam-cuoi-the-ky-xix-1975', focus: 'Đề cương học phần và tám câu hỏi thi dẫn tới bài trả lời.' },
      ], exercises: ['Hoà âm và đệm piano cho một bài dân ca (ví dụ Lý cây đa hoặc Trống cơm) theo hai cách: giữ trọn ngũ cung và hoà âm chức năng; ghi lại khác biệt về màu sắc.', 'Trả lời đầy đủ một câu trong tám câu hỏi thi của bài đề cương, dài khoảng hai trang, có dẫn nguồn.'] },
    ],
  },
  {
    id: 'jazz-theory-book-1',
    title: 'The Jazz Theory Book',
    volume: 'Tập 1 · Nền tảng',
    subtitle: 'Nhập môn jazz, swing, blues, hợp âm jazz, ii – V – I, turnaround, line cliché và cách đọc một tiến trình.',
    author: 'Lamar',
    audience: 'Đã học Nhạc Lý Cơ Bản và hợp âm 7; người chơi piano muốn bước vào jazz',
    hue: 42,
    glyph: '♭',
    coverImage: jazzCover1,
    preface: jazzPreface(1, 'nhập môn, swing, blues, hợp âm jazz và các tiến trình — nền móng của mọi tập sau.'),
    parts: JAZZ_PARTS.slice(0, 4),
  },
  {
    id: 'jazz-theory-book-2',
    title: 'The Jazz Theory Book',
    volume: 'Tập 2 · Hoà âm và thế bấm',
    subtitle: 'Hệ thống hợp âm – âm giai, xếp hợp âm và thế bấm từ shell tới upper structure, tay trái, bass đi, comping và đệm.',
    author: 'Lamar',
    audience: 'Đã học Tập 1',
    hue: 42,
    glyph: '♭',
    coverImage: jazzCover2,
    preface: jazzPreface(2, 'hợp âm – âm giai, thế bấm, tay trái và đệm — lý thuyết thành âm thanh trên phím đàn.'),
    parts: JAZZ_PARTS.slice(4, 7),
  },
  {
    id: 'jazz-theory-book-3',
    title: 'The Jazz Theory Book',
    volume: 'Tập 3 · Tái hoà âm và hình thức',
    subtitle: 'Thay thế hợp âm, hợp âm lướt, tái hoà âm (gospel, đổi nhịp, đổi thể loại), constant structures, ca khúc 32 ô, rhythm changes và vòng Coltrane.',
    author: 'Lamar',
    audience: 'Đã học Tập 1 – 2',
    hue: 42,
    glyph: '♭',
    coverImage: jazzCover3,
    preface: jazzPreface(3, 'thay thế, tái hoà âm và các hình thức chuẩn mọi người chơi jazz phải thuộc.'),
    parts: JAZZ_PARTS.slice(7, 9),
  },
  {
    id: 'jazz-theory-book-4',
    title: 'The Jazz Theory Book',
    volume: 'Tập 4 · Ngẫu hứng và sáng tác',
    subtitle: 'Ngẫu hứng từ nốt dẫn hướng tới superimposition và triad pairs, xây dựng và phân tích bài solo, sáng tác, jazz điệu thức và jazz hiện đại.',
    author: 'Lamar',
    audience: 'Đã học Tập 1 – 3',
    hue: 42,
    glyph: '♭',
    coverImage: jazzCover4,
    preface: jazzPreface(4, 'ngẫu hứng — nền tảng, phương pháp, nâng cao, bài solo — rồi sáng tác và jazz hiện đại.'),
    parts: JAZZ_PARTS.slice(9, 13),
  },
  {
    id: 'jazz-licks',
    title: 'Jazz Licks',
    volume: '1001 câu nhạc',
    subtitle: '1001 lick Lamar soạn trên hệ thống lý thuyết của thư viện: lick theo loại hợp âm, lick trên ii – V – I, turnaround, blues và chuỗi át, lick theo phong cách — đủ ký hiệu hợp âm, mỗi lick một dòng phân tích.',
    author: 'Lamar',
    audience: 'Đã học hợp âm 7 và ii – V – I; người chơi piano muốn có từ vựng ngẫu hứng',
    hue: 42,
    glyph: '♭',
    coverImage: jazzLicksCover,
    preface: `
Học ngẫu hứng jazz giống học một ngôn ngữ: cần lý thuyết để hiểu ngữ pháp, nhưng cũng cần **từ vựng** — những câu nhạc ngắn nghe đúng "giọng" jazz. Cuốn này là kho từ vựng ấy: **1001 lick** viết mới, đi kèm bộ *The Jazz Theory Book* và các bài jazz của thư viện.

## Lick được viết thế nào
Mỗi lick được soạn từ các thủ pháp của lý thuyết — âm giai cho từng hợp âm, âm giai bebop, rải hợp âm, bao vây, nốt tiếp cận cromatic, nốt dẫn hướng — rồi **kiểm tra bằng chương trình** theo đúng các quy tắc của thư viện: nốt hợp âm ở phách, nốt tránh chỉ lướt qua, nốt cromatic giải quyết nửa cung, đổi hợp âm bằng nốt hợp âm, kết ở nốt hợp âm. Lick sai một quy tắc bị loại; trong các lick đạt, chương trình giữ lick nối hợp âm đẹp nhất. Danh sách quy tắc ở chương đầu. Riêng *The Lick* ở chương cuối là câu sáo nổi tiếng, có ghi nguồn.

## Cách học
1. Đọc chương đầu để biết cách đọc ký hiệu và chú thích.
2. Mỗi ngày vài lick: chơi chậm, swing, ở ba giọng; đưa vào một bài thật.
3. Quy tắc bảo đảm lick đúng ngữ pháp; còn hay hay không thì phải chơi và nghe. Lick nào chưa vừa tai, hãy sửa — đó là bước đầu của câu nhạc riêng của bạn.
`,
    parts: [
      { title: 'Lick theo loại hợp âm', intro: 'Từ vựng trên từng loại hợp âm: maj7 – 6, m7, 7, át biến hoá, nửa giảm, bảy giảm, chủ thứ.', chapters: [
        { slug: 'jazz-licks-lo-trinh', focus: 'Cách dùng sách, cách đọc chú thích và các quy tắc.' },
        { slug: 'jazz-licks-maj7', focus: 'Ionian, Lydian, bebop trưởng.' },
        { slug: 'jazz-licks-m7', focus: 'Dorian, bebop Dorian.' },
        { slug: 'jazz-licks-at', focus: 'Mixolydian, bebop át.' },
        { slug: 'jazz-licks-at-bien-hoa', focus: 'Biến đổi, bát cung, Phrygian át, cặp hợp âm ba.' },
        { slug: 'jazz-licks-nua-giam', focus: 'Locrian, Locrian ♮2.' },
        { slug: 'jazz-licks-giam', focus: 'Bát cung cung – nửa cung.' },
        { slug: 'jazz-licks-thu-giai-dieu', focus: 'Thứ giai điệu trên m6 và m(maj7).' },
      ], exercises: ['Chọn mỗi chương ba lick; chuyển cả ba sang 12 giọng theo vòng quãng 5.', 'Lấy một lick maj7 và đổi thành lick m7 bằng cách hạ nốt 3 và nốt 7; kiểm tra nốt nào thành nốt tránh.', 'Viết một lick của bạn trên G7alt chỉ dùng hai hợp âm ba E♭ và D♭.'] },
      { title: 'Lick trên tiến trình', intro: 'Câu nhạc đi qua nhiều hợp âm: ii – V – I trưởng và thứ, thay thế tritone, chuỗi át, turnaround, blues.', chapters: [
        { slug: 'jazz-licks-ii-v-i', focus: 'ii – V – I trưởng, hai đến bốn ô.' },
        { slug: 'jazz-licks-ii-v-i-thu', focus: 'm7♭5 – 7alt – m6.' },
        { slug: 'jazz-licks-thay-the-tritone', focus: 'ii – ♭II7 – I.' },
        { slug: 'jazz-licks-chuoi-at', focus: 'III7 – VI7 – II7 – V7 – I.' },
        { slug: 'jazz-licks-turnaround', focus: 'I – vi – ii – V và các biến thể.' },
        { slug: 'jazz-licks-blues', focus: 'Các đoạn của blues 12 ô.' },
      ], exercises: ['Ghép bốn lick ii – V – I ở bốn giọng khác nhau thành một chorus Autumn Leaves – kiểu (ii – V – I trưởng rồi thứ).', 'Chơi một blues 12 ô chỉ bằng lick của chương blues, nối các lick bằng nốt dẫn hướng.', 'Đánh dấu trong ba lick bất kỳ mọi chỗ nối ♭7 → 3.'] },
      { title: 'Lick theo phong cách', intro: 'Blues – soul, jazz điệu thức và câu sáo nổi tiếng nhất.', chapters: [
        { slug: 'jazz-licks-blues-soul', focus: 'Âm giai blues, nốt xanh.' },
        { slug: 'jazz-licks-dieu-thuc', focus: 'Dorian, ngũ cung, quãng 4.' },
        { slug: 'jazz-licks-the-lick', focus: '"The Lick" và cách dùng nó.' },
      ], exercises: ['Ngẫu hứng hai chorus trên một vamp Dm7 (16 ô), dùng xen lick ngũ cung và lick quãng 4.', 'Chèn The Lick vào một solo ii – V – I của bạn ở ba vị trí khác nhau trong ô nhịp.'] },
    ],
  },
  {
    id: 'xuong-am-cromatic',
    title: 'Solfège',
    volume: 'Xướng âm cromatic và chuyển giọng',
    subtitle: 'Các dạng trưởng – thứ, nốt biến âm, nốt cromatic và âm giai cromatic, chuyển giọng sang giọng gần và giọng xa, chuyển giọng trùng âm — 45 bài, 270 giai điệu mới có nút nghe, theo phương pháp giáo trình xướng âm nhạc viện của A. Agazhanov.',
    author: 'Lamar',
    audience: 'Sinh viên cao đẳng – đại học nhạc viện; đã đọc vững điều thức diatonic',
    hue: 222,
    glyph: '𝄞',
    coverImage: xuongAmCover,
    preface: `
Cuốn này là giáo trình **xướng âm một bè** cho chặng thứ hai của môn học: sau khi đã đọc vững các giọng diatonic, người học bước vào **cromatic** và **chuyển giọng**. Kế hoạch năm chương, thứ tự các bài và phương pháp đi theo giáo trình xướng âm của Artyom Agazhanov ở Nhạc viện Moskva (*Курс сольфеджио*, tập 2: *Хроматизм и модуляция*, 1973) — một trong các giáo trình chuẩn của hệ thống nhạc viện Nga – Xô viết. Sách gốc còn bản quyền nên ở đây **không chép một bài nào**: lời giảng là lời của người biên soạn, mọi bài tập và 270 giai điệu đều soạn mới và được kiểm tra theo luật hoà âm, giai điệu ghi ở bài lộ trình.

## Cách học
1. Đọc [[xuong-am-cromatic-lo-trinh|bài lộ trình]]: phương pháp, kế hoạch chín bước đọc một giai điệu, cách dùng các nút nghe.
2. Mỗi bài: làm kỹ các bài tập I – VI trước (âm giai, câu mẫu, bậc, quãng, mô tiến, hợp âm), rồi mới đọc giai điệu.
3. Luôn đánh nhịp khi hát; hát xong cả bài mới bấm *Nghe* để kiểm tra.
4. Các giai điệu khoá Fa dành cho giọng nam; giọng nữ có thể đọc chúng cao một quãng 8.
`,
    parts: [
      { title: 'Mở đầu', intro: 'Phương pháp của giáo trình, cách dùng sách và phần chuẩn bị: câu mẫu, cách hát nốt cromatic, cách đổi điểm tựa của tai khi chuyển giọng.', chapters: [
        { slug: 'xuong-am-cromatic-lo-trinh', focus: 'Phương pháp, kế hoạch đọc một giai điệu, cấu trúc bài.' },
        { slug: 'xuong-am-cromatic-phan-chuan-bi', focus: 'Câu mẫu, cromatic, chuyển giọng.' },
      ], exercises: ['Học thuộc các câu mẫu của Đô trưởng và Đô thứ, hát ở hai quãng 8.', 'Hát bất kỳ bậc nào của Đô trưởng mà thầy cô (hay bạn học) chỉ định, chỉ sau khi nghe hợp âm chủ.'] },
      { title: 'Các dạng trưởng và thứ', intro: 'Ba dạng trưởng (tự nhiên, hoà thanh, giai điệu), ba dạng thứ và hai giọng cùng tên. Sáu bài đầu chỉ dùng Đô trưởng và Đô thứ; sáu bài sau lặp lại cùng nội dung ở nhiều giọng, xếp đồng tâm quanh Đô.', chapters: [
        { slug: 'xuong-am-cromatic-1-1', focus: 'Trưởng hoà thanh; Bậc VI hạ; 2 tăng và 7 giảm.' },
        { slug: 'xuong-am-cromatic-1-2', focus: 'Trưởng giai điệu; Bậc VI và VII hạ; 4 tăng và 5 giảm.' },
        { slug: 'xuong-am-cromatic-1-3', focus: 'Ba dạng trưởng nối tiếp nhau; 5 tăng và 4 giảm; Mô tiến.' },
        { slug: 'xuong-am-cromatic-1-4', focus: 'Thứ tự nhiên, hoà thanh, giai điệu; Các quãng tăng, giảm của thứ hoà thanh; Mô tiến.' },
        { slug: 'xuong-am-cromatic-1-5', focus: 'Đặt cạnh nhau hai giọng cùng tên: Đô trưởng – Đô thứ; Giải quyết quãng tăng, giảm trong hai giọng cùng tên; Mô tiến.' },
        { slug: 'xuong-am-cromatic-1-6', focus: 'Đặt cạnh nhau hai giọng cùng tên: Đô thứ – Đô trưởng; Giải quyết quãng 2 trưởng và 7 thứ; Mô tiến.' },
        { slug: 'xuong-am-cromatic-1-7', focus: 'Trưởng hoà thanh; Nhiều giọng khác nhau; 2 tăng và 7 giảm.' },
        { slug: 'xuong-am-cromatic-1-8', focus: 'Trưởng giai điệu; Nhiều giọng khác nhau; 4 tăng và 5 giảm.' },
        { slug: 'xuong-am-cromatic-1-9', focus: 'Ba dạng trưởng nối tiếp nhau; Nhiều giọng khác nhau; 5 tăng và 4 giảm.' },
        { slug: 'xuong-am-cromatic-1-10', focus: 'Ba dạng thứ; Nhiều giọng khác nhau; Các quãng tăng, giảm của thứ hoà thanh.' },
        { slug: 'xuong-am-cromatic-1-11', focus: 'Trưởng và thứ cùng tên; Nhiều giọng khác nhau; Quãng tăng, giảm trong hai giọng cùng tên.' },
        { slug: 'xuong-am-cromatic-1-12', focus: 'Thứ và trưởng cùng tên; Nhiều giọng khác nhau; Giải quyết 2 trưởng và 7 thứ.' },
      ], exercises: ['Hát âm giai của ba dạng trưởng và ba dạng thứ ở Đô, rồi ở Mi♭ và La, mỗi âm giai một tiết tấu khác.', 'Hát lần lượt mọi quãng tăng, giảm của trưởng hoà thanh và thứ hoà thanh ở một giọng bất kỳ, kèm giải quyết.', 'Chọn một giai điệu của chương, chuyển sang giọng cùng tên và hát lại.'] },
      { title: 'Nốt biến âm kề các bậc chính', intro: 'Bậc IV nâng và hạ, bậc II nâng và hạ trong trưởng và thứ: mỗi nốt biến âm được nghe như nốt dẫn tới bậc chính bên cạnh, xuất hiện trong hợp âm át của át, hợp âm Napoli và các hợp âm bảy giảm.', chapters: [
        { slug: 'xuong-am-cromatic-2-1', focus: 'Bậc IV nâng của trưởng tự nhiên; 4 tăng và 5 giảm; Mô tiến.' },
        { slug: 'xuong-am-cromatic-2-2', focus: 'Bậc IV nâng trong trưởng hoà thanh và giai điệu; 6 tăng và 3 giảm; Mô tiến.' },
        { slug: 'xuong-am-cromatic-2-3', focus: 'Bậc IV nâng trong giọng thứ; 2 tăng và 7 giảm; Mô tiến.' },
        { slug: 'xuong-am-cromatic-2-4', focus: 'Bậc IV nâng trong hai giọng cùng tên; Mô tiến; Chuỗi hợp âm.' },
        { slug: 'xuong-am-cromatic-2-5', focus: 'Bậc IV hạ trong giọng thứ; Mô tiến; Chuỗi hợp âm.' },
        { slug: 'xuong-am-cromatic-2-6', focus: 'Bậc II nâng và bậc II hạ trong trưởng tự nhiên; 2 tăng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-2-7', focus: 'Bậc II nâng và bậc II hạ trong trưởng hoà thanh và giai điệu; 4 tăng kép và 5 giảm kép; Mô tiến.' },
        { slug: 'xuong-am-cromatic-2-8', focus: 'Bậc II hạ trong giọng thứ; 3 giảm và 6 tăng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-2-9', focus: 'Bậc II hạ trong hai giọng cùng tên; Ôn các quãng biến âm; Mô tiến.' },
      ], exercises: ['Hát âm giai trưởng có bậc IV nâng khi đi lên, bậc II hạ khi đi xuống; làm lại ở giọng thứ.', 'Hát các cặp quãng 6 tăng – 3 giảm, 4 tăng kép – 5 giảm kép ở ba giọng, kèm giải quyết.', 'Viết một câu 4 ô có hợp âm át của át, hát rồi kiểm tra bằng đàn.'] },
      { title: 'Nốt cromatic, âm giai cromatic', intro: 'Nốt thêu và nốt lướt cromatic quanh mọi bậc; âm giai cromatic trưởng và thứ ghi theo quy tắc; quãng và hợp âm bảy hát từ một nốt cho trước.', chapters: [
        { slug: 'xuong-am-cromatic-3-1', focus: 'Nốt thêu cromatic quanh bậc I, III, V của trưởng và thứ; 2 thứ và 2 trưởng từ một nốt cho trước; Mô tiến.' },
        { slug: 'xuong-am-cromatic-3-2', focus: 'Nốt thêu cromatic quanh mọi bậc của trưởng và thứ; 3 thứ và 3 trưởng từ một nốt cho trước; Mô tiến.' },
        { slug: 'xuong-am-cromatic-3-3', focus: 'Nốt lướt cromatic; bốn nốt dưới của âm giai cromatic trưởng và thứ; 4 đúng và 5 đúng từ một nốt cho trước; Hợp âm bảy bậc II từ một nốt cho trước.' },
        { slug: 'xuong-am-cromatic-3-4', focus: 'Nốt lướt cromatic; bốn nốt trên của âm giai cromatic trưởng và thứ; 6 thứ và 6 trưởng từ một nốt cho trước; Hợp âm bảy át từ một nốt cho trước.' },
        { slug: 'xuong-am-cromatic-3-5', focus: 'Âm giai cromatic đầy đủ của trưởng và thứ; 7 thứ và 7 trưởng từ một nốt cho trước; Mô tiến.' },
      ], exercises: ['Hát âm giai cromatic của Đô trưởng và Đô thứ, đi lên và đi xuống, dừng ở các bậc diatonic.', 'Từ một nốt bất kỳ, hát mọi quãng từ 2 thứ tới 7 trưởng, đi lên và đi xuống.', 'Hát hợp âm bảy át, bảy giảm, bảy nửa giảm và bảy thứ từ cùng một nốt.'] },
      { title: 'Chuyển giọng sang giọng họ hàng bậc một', intro: 'Từ một giọng trưởng sang năm giọng họ hàng diatonic và giọng hạ át thứ; từ một giọng thứ sang năm giọng họ hàng và giọng át trưởng — qua hợp âm chung, có câu mẫu để đổi điểm tựa của tai.', chapters: [
        { slug: 'xuong-am-cromatic-4-1', focus: 'Chuyển giọng sang giọng bậc VI (giọng thứ song song); Mô tiến; Chuỗi hợp âm chuyển giọng.' },
        { slug: 'xuong-am-cromatic-4-2', focus: 'Chuyển giọng sang giọng bậc V (giọng át); Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-3', focus: 'Chuyển giọng sang giọng bậc III; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-4', focus: 'Chuyển giọng sang giọng bậc IV (giọng hạ át); Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-5', focus: 'Chuyển giọng sang giọng bậc II; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-6', focus: 'Chuyển giọng sang giọng bậc IV thứ (hạ át thứ); Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-7', focus: 'Chuyển giọng sang giọng bậc III (giọng trưởng song song); Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-8', focus: 'Chuyển giọng sang giọng bậc V thứ; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-9', focus: 'Chuyển giọng sang giọng bậc VII; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-10', focus: 'Chuyển giọng sang giọng bậc IV; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-11', focus: 'Chuyển giọng sang giọng bậc VI; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-4-12', focus: 'Chuyển giọng sang giọng bậc V trưởng; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
      ], exercises: ['Với Đô trưởng và La thứ: liệt kê các giọng họ hàng bậc một, và cho mỗi giọng một hợp âm chung.', 'Hát chuỗi hợp âm chuyển giọng từ Đô trưởng sang từng giọng họ hàng và trở về.', 'Đọc lại ba giai điệu của chương, mỗi bài ở một giọng mới.'] },
      { title: 'Chuyển giọng sang các giọng xa', intro: 'Chuyển điều thức, chuyển giọng dần dần qua giọng trung gian (khác hai, ba dấu hoá trở lên), chuyển giọng qua các hợp âm mượn (♭II, ♭VI, hạ át thứ) và chuyển giọng trùng âm qua hợp âm bảy giảm, hợp âm bảy át – sáu tăng và hợp âm ba tăng.', chapters: [
        { slug: 'xuong-am-cromatic-5-1', focus: 'Chuyển điều thức sang giọng trưởng cùng tên; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-5-2', focus: 'Chuyển điều thức sang giọng thứ cùng tên; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-5-3', focus: 'Chuyển giọng sang giọng khác hai dấu hoá; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-5-4', focus: 'Chuyển giọng sang giọng khác ba dấu hoá trở lên; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-5-5', focus: 'Chuyển giọng qua hợp âm bậc II hạ, bậc VI hạ và giọng thứ cùng tên; Chuỗi hợp âm chuyển giọng; Mô tiến.' },
        { slug: 'xuong-am-cromatic-5-6', focus: 'Chuyển giọng trùng âm qua hợp âm bảy giảm; Hát hợp âm bảy giảm và giải quyết; Chuỗi hợp âm.' },
        { slug: 'xuong-am-cromatic-5-7', focus: 'Chuyển giọng trùng âm qua hợp âm bảy át và hợp âm ba tăng; Các cách giải quyết hợp âm bảy át và hợp âm ba tăng; Chuỗi hợp âm.' },
      ], exercises: ['Viết lại hợp âm bảy giảm Si – Rê – Fa – La♭ theo bốn giọng thứ khác nhau và giải quyết mỗi cách.', 'Hát hợp âm bảy át Sol – Si – Rê – Fa giải quyết về Đô, rồi viết lại thành hợp âm sáu tăng và giải quyết về Si.', 'Tìm một đường đi từ Đô trưởng tới Mi trưởng qua hai giọng trung gian; hát chuỗi hợp âm của đường đi ấy.'] },
    ],
  },
  {
    id: 'nghien-cuu-thanh-ca-viet-nam',
    title: 'Nghiên Cứu Thánh Ca Việt Nam',
    volume: 'Lịch sử · Phụng vụ · Thanh điệu · Nhạc sĩ',
    subtitle: 'Thánh ca và thánh nhạc Công giáo Việt Nam qua nguồn tư liệu: từ đọc kinh và Ngắm thời truyền giáo, các nhạc đoàn 1945 – 1975, tiếng Việt vào phụng vụ, văn kiện và Uỷ ban Thánh nhạc, đến thanh điệu – giai điệu, dân ca trong thánh ca và chân dung nhạc sĩ.',
    author: 'Lamar',
    audience: 'Ca trưởng, ca viên, người soạn thánh ca, sinh viên âm nhạc và người nghiên cứu âm nhạc Việt Nam muốn có một bản tổng hợp có nguồn',
    hue: 52,
    glyph: '✠',
    coverImage: thanhCaCover,
    preface: `
Thánh ca Công giáo là một trong những kho ca khúc tiếng Việt lớn nhất, được hát mỗi tuần ở hàng nghìn giáo xứ, nhưng rất ít được trình bày thành sách tham khảo. Tư liệu nằm rải rác: văn kiện của Giáo hội, tổng kết của các Uỷ ban Thánh nhạc, vài luận án trong và ngoài nước, báo chí Công giáo, hồi ức của các nhạc sĩ. Cuốn sách này gom những gì đọc được và kiểm được thành một lộ trình.

## Tinh thần của sách
- **Mỗi khẳng định có nguồn.** Mỗi chương có tài liệu tham khảo ở cuối; chỗ có số trang thì ghi ngay trong câu.
- **Ghi chỗ lệch thay vì chọn một bên.** Năm thành lập Uỷ ban Thánh nhạc, tác giả lời một bài hát, số bài của một nhạc sĩ… khi các nguồn khác nhau, chương nêu cả hai.
- **Tôn trọng bản quyền.** Sách của Văn Chi, Kim Long, luận án Nguyễn Xuân Thảo và các công trình còn bản quyền chỉ được tóm lược bằng lời người biên soạn, trích ngắn có trang. Phần chưa đọc được toàn văn được ghi rõ.
- **Trung tính.** Sách trình bày âm nhạc và tư liệu; không đánh giá đức tin, không tung hô cá nhân.

## Cấu trúc
1. **Phần I – IV:** lịch sử, từ đêm Tuần Thánh thời Rhodes đến thánh ca sau 1975 và ở hải ngoại.
2. **Phần V – VI:** văn kiện, cấu trúc phụng vụ, thể chế (Hướng dẫn mục vụ Thánh nhạc, chuẩn nhận, ca đoàn, nhạc cụ).
3. **Phần VII – VIII:** lý thuyết — thanh điệu và giai điệu, cung kinh, Ngắm, thánh vịnh đáp ca, hoà âm hợp xướng lời Việt; chất liệu dân tộc và hội nhập văn hoá.
4. **Phần IX:** chân dung nhạc sĩ và bảng tra.
5. **Phần X:** đọc theo sách và luận án; danh mục nghiên cứu và những câu hỏi còn mở.

## Cách đọc
1. **Ca trưởng, ca viên:** Phần V – VI rồi các chương lý thuyết ở Phần VII.
2. **Người soạn thánh ca:** Phần VII – VIII, sau đó đọc chân dung các nhạc sĩ ở Phần IX.
3. **Người nghiên cứu:** đọc theo thứ tự, kết thúc ở Phần X — nơi liệt kê những gì còn thiếu tư liệu để bạn bổ sung.
`,
    parts: [
      { title: 'Nhập môn: bản đồ và các cách chia thời kỳ', intro: 'Thánh ca Việt Nam được kể theo nhiều cách chia thời kỳ khác nhau. Phần mở đầu đặt chúng cạnh nhau và chỉ ra chỗ chúng khớp, chỗ lệch.', chapters: [
        { slug: 'thanh-ca-viet-nam', focus: 'Bản đồ toàn mục, lộ trình đọc và nguyên tắc ghi nguồn.' },
        { slug: 'phan-ky-thanh-nhac-viet-nam', focus: 'Ba cách chia thời kỳ thánh nhạc Công giáo Việt Nam (Văn Chi 1945 – 1975, Nguyễn Đình Lâm qua Bùi Trung Thành, Tuan Hoang) đặt cạnh nhau, kèm dòng thời gian các mốc từ…' },
      ], exercises: ['Vẽ một dòng thời gian từ 1624 đến nay, đặt ba cách chia thời kỳ lên ba dòng song song; đánh dấu những mốc mà các nguồn ghi khác nhau.'] },
      { title: 'Thời truyền giáo đến 1944', intro: 'Trước khi có "thánh ca tiếng Việt" theo nghĩa hiện đại đã có đọc kinh, ngâm Ngắm, ca vãn và sách Nôm Công giáo. Phần này phân biệt rõ chứng cứ sơ cấp với điều chỉ được kể lại.', chapters: [
        { slug: 'dem-tuan-thanh-thoi-rhodes', focus: 'Đoạn Alexandre de Rhodes kể việc chia thương khó thành mười lăm đề tài và tắt dần mười lăm ngọn nến ở Đàng Ngoài;' },
        { slug: 'maiorica-va-sach-nom-cong-giao', focus: 'Girolamo Maiorica SJ (sinh 1591 hoặc 1589, mất 27.01.1656) được ghi là soạn 48 cuốn sách đạo bằng chữ Nôm;' },
        { slug: 'ca-van-va-van-van-cong-giao', focus: 'Các tác phẩm văn vần Công giáo bằng chữ Nôm thế kỷ XVII – XIX (lục bát, song thất lục bát, vãn, diễn ca) theo bài tổng quan của Bùi Công Thuấn;' },
        { slug: 'nhung-bai-hat-tieng-viet-dau-tien', focus: 'Các nhân vật và tập hát được nêu cho giai đoạn trước 1945: Lm.' },
      ], exercises: ['Chọn một mốc trong phần này (bản văn Ngắm, sách hát đầu tiên…) và liệt kê: nguồn nào nói, nguồn đó thuộc loại sơ cấp hay thứ cấp, còn thiếu gì để khẳng định.'] },
      { title: '1945 – 1975: các nhạc đoàn và tiếng Việt vào phụng vụ', intro: 'Ba mươi năm hình thành kho thánh ca tiếng Việt: các nhạc đoàn miền Bắc, cuộc di cư 1954, đời sống thánh nhạc miền Nam và các văn kiện cho phép dùng tiếng Việt trong phụng vụ.', chapters: [
        { slug: 'nhac-doan-le-bao-tinh', focus: 'Nhạc đoàn thành lập tháng 7/1945 (Sở Kiện, Hà Nam theo hai nguồn;' },
        { slug: 'cac-nhac-doan-mien-bac-1946-1957', focus: 'Điểm lại Sao Mai (Bùi Chu), Ca Thánh (Phát Diệm), Thiên Cung (Hải Phòng), Minh Nhạc (Bắc Ninh) và Tiếng Chuông Nam (Thanh Hoá) cùng các tập in của họ;' },
        { slug: 'thanh-nhac-mien-nam-1954-1975', focus: 'Sau 1954 nhiều nhạc sĩ vào Nam, hình thành các nhóm Thánh Gia, Phụng Ca, Suối Nhạc, tập Hương Thánh Kinh, ca đoàn Hồn Nước và Seraphim;' },
        { slug: 'tieng-viet-vao-phung-vu-1964-1971', focus: 'Bảng các văn kiện cho phép dùng tiếng Việt trong phụng vụ: sắc lệnh 15/6/1964, cho thánh ca 10/9/1965, Lễ Quy 1968, Sách Lễ Rôma 1971, kèm Uỷ ban Phụng tự (24/01/1968);' },
      ], exercises: ['Lập bảng các nhạc đoàn: năm, nơi thành lập, thành viên, tuyển tập; cột cuối ghi chỗ các nguồn còn lệch nhau.'] },
      { title: 'Sau 1975: trong nước và hải ngoại', intro: 'Thánh ca tiếp tục ở hai không gian: trong nước với sách hát chung, Uỷ ban Thánh nhạc và các ban thánh nhạc giáo phận; ở hải ngoại với các cộng đoàn và nhà xuất bản sách hát.', chapters: [
        { slug: 'thanh-ca-sau-1975', focus: 'Thánh ca trong nước sau 1975: nhạc sĩ tự in ronéo vì phần lớn toà giám mục không cấp imprimatur, các tập Chung Lời Ngợi Ca, Trầm Khúc Hoan Ca, Kinh Ngọc, nhạc Taizé…' },
        { slug: 'thanh-ca-hai-ngoai', focus: 'Điều có nguồn về thánh ca của người Việt ở hải ngoại sau 1975 còn rất ít: hai sách hát của OCP (2001 và 2009), hành trình của Paul Văn Chi, Hải Linh, Ngô Duy Linh;' },
      ], exercises: ['So sánh hai bài: những câu hỏi nào về thánh ca hải ngoại hiện chưa có nguồn trả lời, và bạn sẽ tìm ở đâu?'] },
      { title: 'Văn kiện và phụng vụ', intro: 'Thánh ca được dùng trong phụng vụ theo những quy định cụ thể. Phần này đọc các văn kiện từ 1903 đến 1967 và giải thích vị trí của từng bài hát trong Thánh lễ và năm phụng vụ.', chapters: [
        { slug: 'tu-tra-le-sollecitudini-den-vatican-ii', focus: 'Bốn văn kiện của Toà Thánh từ tự sắc Tra le sollecitudini (22-11-1903) đến huấn thị Musicam sacram (5-3-1967) và cách quy định về bình ca, tiếng bản xứ, phụ nữ trong…' },
        { slug: 'sacrosanctum-concilium-chuong-vi', focus: 'Chương VI hiến chế Sacrosanctum Concilium (4-12-1963) gồm số 112–121: kho tàng thánh nhạc, ca đoàn, đào tạo, bình ca, nhạc bản địa, organ và người sáng tác.' },
        { slug: 'musicam-sacram-1967', focus: 'Huấn thị Musicam sacram (5-3-1967) chia việc hát trong Thánh lễ thành ba bậc, quy định vai trò ca đoàn, nhạc cụ và việc phổ nhạc bản dịch.' },
        { slug: 'latinh-va-tieng-viet-trong-thanh-nhac', focus: 'Từ điều 7 năm 1903 (cấm hát tiếng bản xứ ở nghi lễ trọng thể) đến Musicam sacram 1967 và Hướng dẫn mục vụ Thánh nhạc (số 57–62, 70–71): lập trường về Latinh và tiếng…' },
        { slug: 'cac-bai-hat-trong-thanh-le', focus: 'Bảng vị trí và quy tắc hát từng phần Thánh lễ theo Hướng dẫn mục vụ Thánh nhạc (số 126–190) và Quy chế tổng quát Sách lễ Rôma bản Việt (số 40–90), từ ca nhập lễ đến…' },
        { slug: 'nam-phung-vu-va-chon-bai-hat', focus: 'Các mùa trong năm phụng vụ (Vọng, Giáng sinh, Chay, Tam nhật, Phục sinh, Thường niên) và quy tắc kèm theo về Alleluia, Gloria, nhạc cụ khi chọn bài hát, kể cả các…' },
      ], exercises: ['Chọn một Chúa nhật bất kỳ: lập danh sách các phần cần hát theo đúng thứ tự Thánh lễ, ghi quy tắc nào (số điều văn kiện) quyết định lựa chọn ở từng phần.'] },
      { title: 'Thể chế và thực hành', intro: 'Ai quyết định một bài hát được dùng trong phụng vụ, ca đoàn tổ chức thế nào, nhạc cụ nào được phép: Hướng dẫn mục vụ Thánh nhạc, Uỷ ban Thánh nhạc, chuẩn nhận và tác quyền.', chapters: [
        { slug: 'huong-dan-muc-vu-thanh-nhac', focus: 'Văn kiện 232 số của Ủy ban Thánh nhạc HĐGMVN: quyết định áp dụng ký ngày 28-4-2017, bản cập nhật tháng 12-2022, dựa nhiều vào Sing to the Lord (HĐGM Hoa Kỳ, 2007).' },
        { slug: 'uy-ban-thanh-nhac', focus: 'Cơ quan thánh nhạc của Hội đồng Giám mục Việt Nam: các mốc thành lập lệch nhau (1967, 1972, 1994, 1996), nội san Hương Trầm, các kỳ hội thảo (27 năm 2010, 46 năm…' },
        { slug: 'chuan-nhan-imprimatur-thanh-ca', focus: 'Thủ tục chuẩn nhận bài thánh ca (*imprimatur*, phép in) hai tầng thẩm quyền, Thông cáo 2/94 và 3/94 (30-8-1994), ba thẩm định phụng vụ – mục vụ – âm nhạc, tiêu chuẩn…' },
        { slug: 'ca-doan-ca-truong-ca-xuong-vien', focus: 'Vai trò ca đoàn, ca trưởng, người xướng thánh vịnh, ca xướng viên và nhạc công theo Musicam sacram 1967, Quy chế Sách lễ Rôma và Hướng dẫn mục vụ Thánh nhạc (số 29–56).' },
        { slug: 'nhac-cu-trong-phung-vu-viet-nam', focus: 'Từ điều 19 năm 1903 (cấm piano) đến Sacrosanctum Concilium 120, Musicam sacram 62–66 và Hướng dẫn mục vụ số 81–97;' },
      ], exercises: ['Lấy một bài thánh ca mới bạn biết: thử thẩm định theo ba tiêu chuẩn phụng vụ – mục vụ – âm nhạc, mỗi tiêu chuẩn ba câu hỏi.'] },
      { title: 'Lý thuyết: lời Việt và giai điệu', intro: 'Tiếng Việt có sáu thanh điệu, nên viết giai điệu cho lời Việt là vấn đề lý thuyết trung tâm của thánh ca. Phần này trình bày từng hệ quy tắc đã được đề xuất và nói rõ hệ nào có nguồn gốc ở đâu.', chapters: [
        { slug: 'thanh-dieu-va-giai-dieu-thanh-ca', focus: 'Tiếng Việt có sáu thanh (năm hoặc bốn ở một số vùng) nên giai điệu đặt cho lời Việt dễ làm đổi nghĩa;' },
        { slug: 'cung-kinh-cung-sach', focus: 'Cách người Công giáo Việt Nam ngâm lời kinh và đọc sách theo công thức vài nốt, chia ba sắc thái Vui, Thương, Mừng;' },
        { slug: 'ngam-mua-chay', focus: 'Truyền thống ngâm mười lăm đoạn suy niệm Thương khó trong Mùa Chay, có từ thời Alexandre de Rhodes theo một nguồn sơ cấp, nhưng tác giả và niên đại bản văn hiện dùng…' },
        { slug: 'thanh-ca-co-truyen-va-van-dang-hoa', focus: 'Nhóm bài hát của giáo dân theo thang ngũ cung, phần lớn ở ba điệu Xang, Xự, Xê (có thêm Liu);' },
        { slug: 'thanh-vinh-dap-ca-va-dau-tru', focus: 'Vị trí của thánh vịnh đáp ca trong Thánh lễ (QCTQ số 61, HDMVTN số 144 – 149) và đề xuất ba dấu trụ cao – trung – trầm của Ngọc Kôn (2012) để xướng lời Việt;' },
        { slug: 'dau-giong-trong-hop-xuong', focus: 'Theo luận án Nguyễn Bách (2015), ca từ và dấu giọng là khó khăn hàng đầu của hoà âm hợp xướng tiếng Việt;' },
        { slug: 'hoang-kieu-thanh-dieu-va-dieu-thuc', focus: 'Luận điểm của Hoàng Kiều (2001, qua tổng quan 2025) rằng thanh điệu quyết định cấu trúc điệu thức nhạc cổ truyền Việt Nam, nghiên cứu 127 làn điệu chèo;' },
      ], exercises: ['Chọn một câu Thánh vịnh tiếng Việt khoảng 12 chữ: ghi thanh điệu từng chữ, viết hai giai điệu theo hai hệ quy tắc khác nhau, hát lại và ghi chỗ lời bị "ngược dấu".'] },
      { title: 'Sáng tác và hội nhập văn hoá', intro: 'Thánh ca Việt dùng chất liệu dân tộc đến đâu: ngũ cung, làn điệu Quan họ, âm nhạc người Mường; và cuộc thảo luận về "hội nhập" hay "tiếp biến" văn hoá.', chapters: [
        { slug: 'bon-huong-sang-tac-thanh-ca', focus: 'Phân loại của Tùng Công Kiều (Boston University, 2009) về bốn hướng sáng tác thánh ca Việt Nam: dùng bình ca, hợp xướng Tây phương, nhạc trẻ và hội nhập thật sự trên…' },
        { slug: 'ngu-cung-trong-thanh-ca', focus: 'Con số duy nhất tìm thấy về tỉ lệ ngũ cung trong thánh ca đương đại là 10 trên 20 bài phụng vụ dùng nhiều nhất (Thảo, qua Kiều), kèm ước lượng truyền miệng 100.000 bài;' },
        { slug: 'hoi-nhap-van-hoa-trong-thanh-ca', focus: 'Hội nhập văn hoá (inculturation) và tiếp biến văn hoá (acculturation) áp dụng cho thánh ca: câu hỏi của Thảo, ba lớp hội nhập theo các nguồn, câu trích Thư chung 1980…' },
        { slug: 'thanh-ca-lan-dieu-quan-ho', focus: 'Năm bài thánh ca đặt lời trên làn điệu Quan họ cổ (Tám mối phúc thật, Ai hỏi vì sao, Mến Chúa yêu người, Nghĩa sinh thành, Chúa chăn nuôi tôi) theo Nguyễn Đình Lâm…' },
        { slug: 'thanh-nhac-nguoi-muong-phat-diem', focus: 'Khảo sát thực địa năm 2020 của Bùi Trung Thành ở hai giáo xứ Mường Đồng Bài và An Ngải (Nho Quan, Ninh Bình): làn Bộ Mẹng và Rằng Thường trong Ngắm, bài tự sáng tác,…' },
      ], exercises: ['Phân tích một bài thánh ca bạn biết: thang âm (ngũ cung hay bảy âm), hình thức, quan hệ thanh điệu – giai điệu; xếp nó vào một trong bốn hướng sáng tác và giải thích.'] },
      { title: 'Chân dung nhạc sĩ', intro: 'Những người viết nên kho thánh ca tiếng Việt, mỗi người một trang có nguồn; bảng tra cuối phần gom cả những người mới chỉ có tên và năm.', chapters: [
        { slug: 'bang-tra-nhac-si-thanh-ca', focus: 'Bảng tra nhanh các nhạc sĩ thánh ca đã xuất hiện trong thư viện: tên thánh, bút danh, giáo dân hay linh mục, năm sinh – mất, nguồn và chỗ lệch.' },
        { slug: 'kim-long', focus: 'Phêrô Nguyễn Kim Long (9.1.1941 – 17.6.2025), linh mục học bình ca ở Rôma, tác giả loạt tuyển tập Ca lên đi;' },
        { slug: 'van-chi', focus: 'Paul Chu Văn Chi (sinh 14.5.1949), linh mục thụ phong 15.6.1975, bị giam từ 5.3.1984, sang Úc 1989;' },
        { slug: 'hai-linh', focus: 'Hải Linh (Phanxicô Trần Văn Linh, 1920 – 6.1.1988), giáo dân, nhạc sư và ca trưởng;' },
        { slug: 'hang-belem-1945', focus: 'Bài thánh ca Giáng sinh 1945 của Hải Linh, được kể là viết xong trong ba ngày và hát lần đầu ở nhà thờ chính toà Phát Diệm đêm Giáng sinh;' },
        { slug: 'hung-lan', focus: 'Hùng Lân (Phêrô, 23.6.1922 – 17.9.1986), đoàn trưởng Nhạc đoàn Lê Bảo Tịnh, nhà giáo âm nhạc với nhiều giáo trình;' },
        { slug: 'hoai-duc-va-cao-cung-len', focus: 'Linh mục Giuse Lê Đức Triệu, bút danh Hoài Đức (1.7.1922 – 7.7.2007), phó đoàn Nhạc đoàn Lê Bảo Tịnh;' },
        { slug: 'tien-dung', focus: 'Linh mục Antôn Nguyễn Tiến Dũng (8.6.1924 – 8.8.2005), học sáng tác ở Rôma, lập trường Suối Nhạc năm 1968, tác giả giáo trình và cuốn Tôi viết ca khúc tiếng Việt;' },
        { slug: 'vinh-hanh-huong-thanh-kinh', focus: 'Linh mục Giuse Trần Phúc Hạnh, bút danh Vinh Hạnh (7.5.1931 – 16.3.1966), đưa Thánh Kinh vào thánh ca qua tập Hương Thánh Kinh (1957, 46 bài;' },
        { slug: 'ngo-duy-linh', focus: 'Linh mục Giuse Ngô Duy Linh (30.4.1922 – 20.2.1998), bút danh Thăng Ca, học hoà âm ở Paris, lập Trường Quốc gia Âm nhạc và Kịch nghệ Huế (1961), tự nhận là nhà giáo…' },
        { slug: 'thanh-tam-va-ban-nhac-alleluia', focus: 'Linh mục Phêrô Nguyễn Thành Tâm, Dòng Chúa Cứu Thế, cùng anh em lập ban nhạc Alleluia năm 1967 với bài "Vào Đời";' },
        { slug: 'nguyen-van-hoa-seraphim', focus: 'Phaolô Nguyễn Văn Hoà (20.7.1931 – 14.2.2017), linh mục thụ phong 1959, sau là giám mục Nha Trang và chủ tịch Ủy ban Thánh nhạc;' },
      ], exercises: ['Chọn một nhạc sĩ trong bảng tra chưa có trang riêng: tìm hai nguồn độc lập về năm sinh – mất và ba tác phẩm, ghi rõ nguồn và chỗ lệch.'] },
      { title: 'Theo sách và luận án; câu hỏi còn mở', intro: 'Đọc các công trình chính theo lời của tác giả: Kim Long, Văn Chi, luận án Nguyễn Xuân Thảo; điểm danh các nghiên cứu và những khoảng trống tư liệu.', chapters: [
        { slug: 'kim-long-ve-thanh-nhac', focus: 'Quan điểm của Lm Kim Long (phỏng vấn RFA 2011, bài tiểu sử, đoạn trích của Lm Xuân Thảo): thánh nhạc trước hết là lời cầu nguyện, giai điệu đơn sơ, học bình ca để…' },
        { slug: 'van-chi-catholic-choral-music-in-vietnam', focus: 'Mô tả cuốn Catholic Choral Music in Vietnam 1945–1975 của Paul Văn Chi (Portland, 286 tr.): ba thời kỳ 1945–55, 1955–70, 1970–75 và các tiêu chí phân tích;' },
        { slug: 'luan-an-xuan-thao-2007', focus: 'Tóm lược Chương II (tr.' },
        { slug: 'cac-cong-trinh-nghien-cuu-thanh-ca', focus: 'Bảng các công trình học thuật và tài liệu chính về thánh ca Việt Nam, kèm mức người biên soạn đã đọc: Thảo 2007, Kiều 2009, Văn Chi, Bách 2015, Bùi Trung Thành 2024…' },
        { slug: 'nhung-dieu-chua-biet-ve-thanh-ca-viet-nam', focus: 'Danh sách những điều chưa tìm được nguồn hoặc nguồn còn lệch trong tư liệu về thánh ca Công giáo Việt Nam: tên thật, năm tháng, tuyển tập, văn bản gốc, và các nghiên…' },
      ], exercises: ['Từ danh sách khoảng trống, chọn một câu hỏi và viết đề cương nghiên cứu một trang: câu hỏi, nguồn cần tìm, phương pháp.'] },
    ],
  },
]

/** "Về tác giả", shared by every book and course. */
export const ABOUT_AUTHOR = `
**Lamar** — tên thật là **Trần Lâm**.

- Tốt nghiệp **Piano** hệ trung cấp dài hạn 11 năm tại **Nhạc viện TP. Hồ Chí Minh**.
- Tốt nghiệp đại học chuyên ngành **Âm nhạc học** tại Nhạc viện TP. Hồ Chí Minh.
- Cố vấn và quản lý âm nhạc.
- Nhà sản xuất âm nhạc.
- Nhà nghiên cứu theo hướng **âm nhạc học hệ thống** (*systematic musicology*) — ngành nối lý thuyết âm nhạc với âm học, tâm lý học âm nhạc, khoa học biểu diễn và âm nhạc học tính toán; xem [[am-nhac-hoc-he-thong]].

Các sách và giáo trình trong tủ sách này do Lamar biên soạn và tổng hợp từ thư viện của Trung tâm lý thuyết âm nhạc học by Lamar.
`

/** Opening of every foreword: who compiled the book, how, and what it aims for. */
export const foreword = (title: string) => `
**${title}** do **Lamar** biên soạn và tổng hợp. Nội dung các bài lấy từ thư viện của Trung tâm lý thuyết âm nhạc học by Lamar — nơi Lamar viết và đối chiếu từng bài với nguồn — rồi được sắp xếp lại thành một trình tự học, có lời dẫn, mục tiêu, câu hỏi và bài tập riêng cho sách.

Cuốn sách này không đứng một mình. Nó là một viên gạch trong một công trình lớn hơn nhiều: một **tủ sách âm nhạc tiếng Việt** đi từ nốt nhạc đầu tiên của đứa trẻ ngồi vào đàn cho tới những câu hỏi khó nhất của sáng tác, phân tích và âm nhạc học. Người Việt học nhạc lâu nay phải ghép tri thức từ những mảnh rời: một cuốn dịch chỗ này, một bài giảng chép tay chỗ kia, một video không rõ nguồn. Lamar muốn những mảnh ấy trở thành **một hệ thống liền mạch**, viết bằng tiếng mẹ đẻ, đủ sâu để đứng cạnh các giáo trình của những nền giáo dục âm nhạc lớn nhất thế giới.

## Lamar hướng đến
- **Một bộ giáo trình tiếng Việt có hệ thống.** Mỗi cuốn là một con đường học rõ ràng, từ dễ đến khó, và mọi cuốn nối vào nhau thành một tấm bản đồ chung: nhạc lý dẫn tới hoà âm, hoà âm dẫn tới phức điệu và hình thức, hình thức dẫn tới phân tích và sáng tác. Không có bài nào là ốc đảo.
- **Kiến thức có nguồn, trung thực tới từng dòng.** Mỗi bài ghi tài liệu tham khảo; chỗ nào nguồn chưa đối chiếu hoặc mâu thuẫn được ghi rõ ngay trong bài. Lamar tin rằng người học xứng đáng được biết điều gì là chắc chắn, điều gì còn bỏ ngỏ — và rằng một nền học thuật chỉ đứng vững khi nó dám nói "chỗ này chưa rõ".
- **Đi tới tận nguồn.** Thay vì học qua lời kể lại nhiều lớp, tủ sách đọc thẳng những tác phẩm nền tảng — Fux, Albrechtsberger, Taneev, Sposobin, Mazel, Asafyev và nhiều người khác — rồi đem chúng về tiếng Việt, đặt cạnh nhau, đối chiếu và nối thành một mạch.
- **Học bằng tai và tay.** Mọi khái niệm đều được nghe, chơi trên đàn và tìm lại trong tác phẩm thật. Lý thuyết không phải để thuộc lòng; lý thuyết là cách để nghe sâu hơn, chơi đúng hơn và viết hay hơn.
- **Nhìn âm nhạc rộng hơn lý thuyết sách vở.** Theo tinh thần âm nhạc học hệ thống, các bài nối lý thuyết với âm học, tâm lý nghe, khoa học biểu diễn, lịch sử và triết học — để người học hiểu *vì sao*, không chỉ nhớ *luật*.
- **Phục vụ người dạy lẫn người tự học.** Giáo viên có một trình tự dạy chặt chẽ; người tự học, dù ở bất cứ đâu, có thể tự đi trọn con đường mà không cần ai dắt tay.
- **Mở cho tất cả.** Tri thức âm nhạc không nên là đặc quyền của số ít người may mắn được vào nhạc viện. Ai có một chiếc điện thoại và lòng ham học đều có thể mở tủ sách này ra và bắt đầu.

## Mục tiêu tối thượng
Mục tiêu tối thượng của Lamar là **góp phần đặt nền móng cho một nền học thuật âm nhạc Việt Nam viết bằng tiếng Việt** — một nền móng đủ vững để các thế hệ sau đứng lên đó mà đi xa hơn. Lamar mong có một ngày người Việt học nhạc không còn phải cảm thấy tri thức lớn luôn nằm ở một ngôn ngữ khác; một ngày học trò Việt Nam có thể đọc Sposobin, Fux hay Asafyev bằng chính tiếng mình, hiểu chúng đến tận gốc, rồi dùng chúng để nghe, để chơi, để viết nên âm nhạc của chính dân tộc mình và để đối thoại ngang hàng với thế giới.

Mỗi cuốn sách trong tủ sách là một bước trên con đường ấy. Con đường còn dài, và sẽ không bao giờ thật sự kết thúc — vì âm nhạc không bao giờ kết thúc. Nhưng nếu cuốn sách này giúp một người hiểu sâu hơn một bản nhạc, dạy hay hơn một buổi học, hay can đảm viết ra nốt nhạc đầu tiên của riêng mình, thì nó đã làm được điều Lamar mong muốn.
`
