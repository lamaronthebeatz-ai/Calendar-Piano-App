import type { Article } from '../wiki'
import { KIRNBERGER_SRC } from './kirnberger-a'

/** Kirnberger, Phần I — Abschnitt 6 – 11 và Phụ lục (xem kirnberger-a.ts). */
export const kirnbergerB: Article[] = [
  {
    slug: 'cau-va-ket-kirnberger',
    title: 'Câu hoà âm và kết (Kirnberger, Abschnitt 6)',
    category: 'harmony',
    also: ['form'],
    aliases: ['Periode Kirnberger', 'kết Kirnberger', 'Inganno', 'cadence rompue', 'sixte ajoutée Kirnberger', 'stile coupé', 'kéo dài câu nhạc'],
    summary: 'Abschnitt 6 (tr. 91 – 102): hợp âm như từ, câu hoà âm như câu nói; nối chung và ba cách nối chặt hợp âm; kết trọn với át có quãng 7; kết từ IV, kết kép; ba loại kết chính (trọn, nửa, gãy hay "Inganno"); "sixte ajoutée" của người Pháp; các cách làm yếu kết; độ dài câu, lối "stile coupé" và câu dài chỉ với hai hợp âm.',
    refs: [KIRNBERGER_SRC],
    body: `
Abschnitt 6 mở đầu bằng một so sánh mà cả phần sau dựa vào: **hợp âm trong âm nhạc như từ trong lời nói**. Vài từ nối nhau và mang một nghĩa trọn thành một câu; vài hợp âm nối nhau và khép bằng một kết thành một **câu hoà âm** (*Periode*). Bài nói gồm nhiều câu; bản nhạc gồm nhiều câu hoà âm [^kirnberger-1774, tr. 91]. Đối chiếu: [[cau-ket]].

## 1. Nối hợp âm [^kirnberger-1774, tr. 91 – 93]
- **Nối chung.** Các hợp âm phải cùng một giọng và tai phải cảm được điều đó. Vì vậy hợp âm đầu tiên cần in giọng vào tai ngay, tức là hợp âm ba chủ, vì nó có đủ các "dây chính yếu". Ngoại lệ: nếu câu trước đã kết vào chủ của giọng mới thì có thể mở câu bằng thể đảo hay một hợp âm khác của giọng.
- Ngay sau hợp âm ba chủ, đừng đi vào hợp âm ba giảm trên bậc 7, cũng đừng (trong giọng trưởng) đi vào hợp âm ba trên bậc 3, vì chúng gợi một giọng khác.
- **Nối chặt** có ba cách:
  1. **Âm gốc gần nhau.** Mỗi âm mang theo cảm giác về quãng 5 của nó, nên âm gốc đi bằng bước nhảy thuận (quãng 5, 4, 3) là dễ nhất. Nhược điểm: ở mỗi bước như vậy tai đều có thể dừng, vì nó đã thoả mãn.
::scan kirnberger #151,#152 | Âm gốc đi bằng bước nhảy thuận nối chặt hơn âm gốc đi bậc (tr. 92)
  2. **Dùng thể đảo** thay hợp âm gốc. Thể đảo kém hoàn hảo nên tai chờ một hoà âm hoàn hảo hơn. Ông viết: "sự liền mạch đẹp nhất là khi tai luôn chờ một hoà âm hoàn hảo hơn mà nó chỉ đến ở cuối câu".
::scan kirnberger #153 | Câu dùng thể đảo, tai luôn chờ hoà âm hoàn hảo hơn (tr. 93)
  3. **Nối âm.** Giữ một số âm từ hợp âm này sang hợp âm sau, nhất là khi âm giữ lại thành nghịch ở hợp âm sau và đòi được giải quyết. Như vậy các hợp âm "nối với nhau không tách rời được".
::scan kirnberger #154 | Nối bằng âm giữ lại thành nghịch: "nối không tách rời" (tr. 93)

## 2. Kết trọn [^kirnberger-1774, tr. 93 – 96]
- Chỉ thuận âm hoàn hảo mới đem lại sự yên. Vì vậy hợp âm cuối phải thuận, và hợp âm ba ở dạng hoàn hảo nhất cho kết hoàn hảo nhất.
- Trong câu nói, ta đoán được từ cuối trước khi nó được nói ra. Cũng vậy, kết trọn nhất có hợp âm áp chót là hợp âm bậc 5, và càng trọn hơn nếu hợp âm ấy có quãng 7.
::scan kirnberger #155 | Áp chót là hợp âm bậc 5 (tr. 94)
- Bè trên cũng góp phần: quãng 3 lớn của hợp âm áp chót (dẫn âm) lên quãng 8, quãng 7 xuống quãng 3. Đó là **Finalcadenz** hay **Hauptschluß** (kết chính), chỉ dùng ở cuối bản.
::scan kirnberger #156 | Kết trọn nhất: dẫn âm lên quãng 8, quãng 7 xuống quãng 3 (tr. 94)
- Kết kém trọn hơn: bass nhảy lên từ Unterdominante vào chủ. Trong giọng thứ, trước kết và ở hợp âm kết lấy quãng 3 lớn.
::scan kirnberger #157 | Kết từ IV; giọng thứ kết bằng quãng 3 lớn (tr. 95)
- **Kết kép** là ghép hai kết trên để xác nhận sự yên. Nhờ kết kép, giọng thứ kết bằng quãng 3 lớn mà không thấy cứng.
::scan kirnberger #158,#159 | Kết kép; kết kép trong giọng thứ (tr. 95)
- Kết một phần lớn giữa bản dùng cùng dạng, nhưng hợp âm cuối ở giọng khác, chẳng hạn giọng át. Bass nền vẫn rơi quãng 5 hay lên quãng 4, và hợp âm áp chót vẫn là át của âm cuối. Đó là "thuộc tính chính yếu của kết trọn".
::scan kirnberger #160 | Kết giữa bản vào giọng át (tr. 95)

## 3. Dấu câu của âm nhạc [^kirnberger-1774, tr. 96 – 98]
- Trong văn, một đoạn lớn gồm các tiết nhỏ, đoạn nhỏ và câu, được đánh dấu bằng dấu phẩy, dấu chấm phẩy, dấu hai chấm và dấu chấm. Âm nhạc cũng có *Einschnitt*, *Abschnitt*, *Periode*.
- Mỗi hợp âm ba hoàn hảo đã là một điểm dừng nhỏ. Điểm dừng rõ hơn khi hợp âm ba ấy đứng trên át và ta tới đó bằng một bước nhảy thuận. Đó là **nửa kết** (*halber Schluß*).
::scan kirnberger #161 | Mỗi hợp âm ba là một điểm dừng nhỏ (tr. 96)
::scan kirnberger #162 | Nửa kết: hợp âm ba trên át (tr. 96)
- Nhà soạn Pháp kết theo kiểu thêm quãng 6 vào hợp âm ba áp chót, gọi là *sixte ajoutée* ("quãng 6 thêm vào"). Họ coi nó là nghịch âm chính yếu, giải quyết đi lên vào quãng 3 của âm gốc sau. Kirnberger viết: "cả nhà soạn Đức lẫn Ý đều không kết theo cách này". Ở họ, quãng 6 đó chỉ xuất hiện như nốt lướt ở nửa kết, không có trong nhịp 2/4 hay 3/8, và không ký số. Xem [[hop-am-6-va-add]].
::scan kirnberger #163 | Kết của người Pháp với "sixte ajoutée" (tr. 97)
::scan kirnberger #164 | Quãng 6 chỉ là nốt lướt ở nửa kết của người Đức và người Ý (tr. 97)
- **Kết gãy.** Loại kết chính thứ ba đến bằng một bước bất ngờ: mọi thứ đã sẵn sàng để kết, nhưng từ át không vào chủ. Người Ý gọi nó là *Inganno* ("lừa"), người Pháp gọi là *cadence rompue*.
::scan kirnberger #165 | Kết gãy, Inganno (tr. 98)
- Kết trọn đem lại sự yên hoàn toàn và dùng để khép các phần chính. Nửa kết và kết gãy không yên hoàn toàn, nhưng cũng được dùng để khép phần chính hoặc chia câu.

## 4. Làm yếu kết [^kirnberger-1774, tr. 98 – 100]
::scan kirnberger #166 | Kết trọn nhất: át có quãng 7, bè trên lên quãng 8 của chủ (tr. 98)
::scan kirnberger #167 | Làm yếu kết bằng các thể đảo: chỉ còn là điểm dừng cho từng câu (tr. 99)
::scan kirnberger #168 | Giải quyết nghịch âm ở bè khác để đảo hợp âm cuối (tr. 99)
- Muốn giữ nguyên kết mà vẫn ngăn sự yên thì thêm quãng 7 vào hợp âm chủ. Khi đó chính hợp âm chủ thành át của một giọng mới.
::scan kirnberger #169 | Thêm quãng 7 vào hợp âm chủ: kết thành bước chuyển (tr. 99)
::scan kirnberger #170,#171 | Nửa kết làm yếu bằng thể đảo; các biến thể của kết gãy (tr. 100)

## 5. Độ dài câu [^kirnberger-1774, tr. 100 – 102]
- Nhạc có lời thì lời quy định mỗi đoạn, mỗi câu, vì hoà âm phải cho tai cảm một điểm dừng đúng chỗ ý của lời đòi. Nhạc khí thì nhà soạn hoàn toàn tự do, trừ ballet và vũ khúc vốn có nhịp điệu định sẵn. Phần nhịp điệu ông dành cho Phần II.
- **Stile coupé.** Ở Pháp từng có mốt viết câu rất ngắn, và mốt ấy lẻn vào âm nhạc: có nhà soạn kết sau mỗi hai ô, thậm chí mỗi ô. Nếu lời đòi như vậy thì không có gì để chê; nhưng ở chỗ không bị ràng buộc thì lối ấy "chẳng mấy chốc thành nhạt và chán".
- Lời khuyên của ông: như trong lời nói, nên làm câu dài hơn là ngắn, rồi chia câu bằng kết yếu, nửa kết, kết gãy. Như vậy mới có "tính câu đoạn thật" (*das wahre Periodische*).
- Nhạc cho giọng hát, flute hay oboe bị giới hạn độ dài câu vì người hát, người thổi cần lấy hơi. Viết cho clavier, organ hay đàn dây thì không bị giới hạn.
- Ông nói ai biết dùng hoà âm thì dễ làm câu khá dài chỉ với hai, ba hợp âm. Thay cho luật, ông đưa ví dụ:
::scan kirnberger #172,#173,#174 | Câu dài trên ít hợp âm (tr. 101)
::scan kirnberger #175 | Câu dài chỉ trên hai hợp âm, có bass nền bên dưới (tr. 102)
- Có thể lấy quãng 3 lớn thay quãng 3 nhỏ tự nhiên, như sắp chuyển giọng, rồi bỏ ngay. Câu vẫn hoàn toàn ở C dur mà hoà âm "hấp dẫn hơn".
::scan kirnberger #176 | Dấu thăng ngẫu nhiên mà câu vẫn hoàn toàn ở C dur (tr. 102)
`,
  },
  {
    slug: 'chuyen-giong-kirnberger',
    title: 'Chuyển giọng sang giọng gần (Kirnberger, Abschnitt 7)',
    category: 'harmony',
    aliases: ['Von der Modulation', 'Ausweichung', 'chuyển giọng Kirnberger', 'giọng họ hàng Kirnberger', 'Point d’Orgue Kirnberger', 'Discantclausel', 'Tenorclausel', 'Baßclausel'],
    summary: 'Abschnitt 7 (tr. 103 – 120): mỗi giọng có tính cách riêng; ba câu hỏi của chuyển giọng; bảng bậc họ hàng và năm giọng gần của giọng trưởng và giọng thứ; luật không bao giờ xoá giọng chính; ở lại bao lâu; báo giọng mới bằng âm lạ (dẫn âm, quãng 7 nhỏ); các kiểu "clausula"; bảng chuyển giọng nhanh nhất từ mỗi hợp âm của C dur; chuyển giọng lừa tai; bảy luật chung và các sơ đồ chuyển giọng cho cả bản.',
    refs: [KIRNBERGER_SRC],
    body: `
Abschnitt 7, *Von der Modulation*, chỉ bàn chuyển giọng "dễ và thường", tức sang các giọng gần nhất. Chuyển sang giọng xa ở bài sau: [[chuyen-giong-xa-kirnberger]]. Đối chiếu: [[chuyen-giong]].

## 1. Tính cách của mỗi giọng [^kirnberger-1774, tr. 103 – 104]
- Ta ở trong một giọng khi giai điệu và hoà âm chỉ dùng các âm của âm giai diatonic của giọng đó. Bản nhạc hơi dài thì không ở mãi một giọng: nó dần đi sang giọng khác rồi cuối cùng trở về giọng chính.
- Mỗi giọng có những dây và quãng riêng, nên có "tính cách riêng, dấu ấn riêng" (xem các bảng gấp ở [[quang-va-thuan-nghich-kirnberger]]). Ông thừa nhận: "không thể giải thích được cái làm nên chỗ khác biệt của mỗi giọng". Nhưng tai đã luyện thì cảm được, và nhà soạn có suy nghĩ, có cảm xúc sẽ chọn giọng theo tính cách của điều muốn diễn tả, dù không có luật nào cho việc ấy. Còn cách chuyển giọng thì có luật.
- Ngày nay có hai mươi bốn âm giai, mỗi âm giai một tính cách, lại còn giữ được các điệu thức của người xưa, nên hoà âm và chuyển giọng đa dạng vô cùng.
- Chuyển giọng có hai kiểu. Kiểu thứ nhất: giọng sau ít tương phản với giọng trước, dễ chịu, êm, hợp với cảm xúc dịu. Kiểu thứ hai: các giọng tương phản, cuốn người nghe nhanh từ cảm xúc này sang cảm xúc khác, hợp với nội dung có những xúc cảm (*Affekte*) mãnh liệt, đổi liên tục. Kiểu nào thì chuyển cũng không được gượng ép.
- Trong C dur, hợp âm G không báo G dur, vì mọi âm của nó đều thuộc C dur. Muốn tai cảm G dur thì trước, cùng lúc hay ngay sau đó phải có một âm lạ với giọng cũ và thuộc giọng mới.
- Có ba câu hỏi: chuyển sang giọng nào, ở lại bao lâu, và chuẩn bị rồi hoàn tất việc chuyển ra sao.

## 2. Sang giọng nào [^kirnberger-1774, tr. 105 – 108]
- Khi giọng đã chiếm tai, ta "nghe" cả âm giai trên mỗi hợp âm. Đổi đột ngột sang một âm giai rất khác, như từ C dur sang E dur (C D E F G A H thành Cis Dis E Fis Gis A H), thì khó chịu "như từ ấm sang lạnh, từ tối ra sáng". Mọi thay đổi phải diễn ra dần dần, trừ khi biểu cảm đòi đúng cái cứng ấy.
- Giọng có nhiều âm chung thì gần nhau: C dur và G dur chỉ khác một dây, còn C dur và Fis dur gần như đối lập. Nhưng chỉ khác một dây vẫn có thể xa, nếu dây ấy trái bản chất của giọng kia. C dur và F dur khác nhau ở H/B, mà H là dẫn âm không thể thiếu của C dur.
::scan kirnberger #177 | Bảng các bậc họ hàng của giọng trưởng và giọng thứ (tr. 106)
- **Năm giọng gần.** Từ giọng trưởng, chuyển không cứng sang: Ober- và Unterdominante (trưởng), Ober- và Untermediante và bậc 2 (thứ). Từ giọng thứ: Ober- và Unterdominante (thứ), Ober- và Untermediante và bậc 7 (trưởng). Không chuyển sang bậc 7 của giọng trưởng hay bậc 2 của giọng thứ, vì ở đó là hợp âm ba giảm.
- Đi qua giọng phụ dễ xoá cảm giác giọng chính và khó quay về. Ví dụ ông đưa: từ C dur vòng sang Fis mol thì đường về (Fis mol, H mol hay E mol, G dur, C dur) "rất cứng và gồ ghề".
- **Châm ngôn**: đừng bao giờ xoá hẳn giọng chính. Chỉ rời giọng chính khi tai đã "no" nó, quanh quẩn gần nó, thỉnh thoảng làm mới cảm giác về nó, để giữ "sự thống nhất của hoà âm".
- Hệ quả: từ G dur (đã chuyển tới từ C) không đi tiếp D dur như khi G là giọng chính, mà đi D mol, giọng họ hàng của C. Từ F dur không đi B dur hay G mol mà đi G dur. Bản không dài thì không coi giọng phụ là giọng chính mới.
::scan kirnberger #178,#179 | Mẫu: từ C dur qua mọi giọng họ hàng rồi về C dur (tr. 108)

## 3. Ở lại bao lâu [^kirnberger-1774, tr. 108 – 109]
::scan kirnberger #180 | Hình mẫu A (giọng chính trưởng) và B (giọng chính thứ): độ dài nốt ứng với thời gian ở mỗi giọng (tr. 109)
- Tuỳ độ dài bản. Ví dụ: hai ô ở giọng chính thì một ô ở giọng quãng 5, nửa ô ở bậc 6. Ông nói thêm "không nhất thiết phải theo".

## 4. Chuyển thế nào [^kirnberger-1774, tr. 109 – 118]
- Chữ *Ausweichung* ("tránh sang") đã cho thấy việc chuyển phải diễn ra dần dần. Cách tốt nhất là cho mỗi câu kết vào giọng của câu sau.
::scan kirnberger #181 | Nửa kết trên G trong C dur: tai không cảm được giọng mới (tr. 110)
- Đặt trước chủ mới hợp âm át của nó, có quãng 3 lớn (âm lạ Fis, là dẫn âm), quãng 7 nhỏ, hoặc cả hai, rồi kết vào chủ mới.
::scan kirnberger #182 | Hợp âm D có Fis (và C) rồi kết vào G: G dur được in vào tai (tr. 110)
- Sang F dur thì quãng 3 lớn của C (E) không lạ với C dur. Phải dùng **quãng 7 nhỏ** B.
::scan kirnberger #183,#184 | Sang F: quãng 3 lớn E không báo giọng mới; quãng 7 nhỏ B thì báo (tr. 111)
- Chú thích 48: âm hoá biến ngẫu nhiên thường báo chuyển giọng nhưng không phải lúc nào cũng vậy. Nếu không thật sự vào giọng đó, hoặc rời đi ngay, thì không có chuyển giọng.
::scan kirnberger #185 | Câu có dấu hoá ngẫu nhiên mà vẫn hoàn toàn ở C dur (chú thích 48, tr. 111)
- Cũng có thể vào giọng mới qua **nửa kết trên át** của nó. Kết vào chủ mới mà không kết trọn thì đảo hợp âm áp chót.
::scan kirnberger #186 | Nửa kết: a sang G dur, b sang A mol, c sang D mol, d sang E mol (tr. 112)
::scan kirnberger #187,#188 | Kết vào G dur bằng thể đảo của hợp âm áp chót: kiểu 1, 3 là Baßclausel, 2, 4 là Discantclausel, 5, 6 là Tenorclausel (tr. 112)

### Bảng chuyển giọng nhanh nhất [^kirnberger-1774, tr. 113 – 117]
Từ bất kỳ hợp âm nào của giọng chính, chỉ cần một hay tối đa hai bước là tới át của mọi giọng gần, rồi kết. Bảng của ông lấy C dur làm giọng chính:
::scan kirnberger #189 | 1. Từ hợp âm chủ sang D mol, E mol, F dur, G dur, A mol (tr. 113)
::scan kirnberger #190 | 2. Từ hợp âm bậc 2 (tr. 114)
::scan kirnberger #193 | 3. Từ hợp âm bậc 3 (tr. 115)
::scan kirnberger #196 | 4. Từ hợp âm bậc 4 (tr. 116)
::scan kirnberger #197 | 5. Từ hợp âm bậc 5 (tr. 116)
::scan kirnberger #198 | 6. Từ hợp âm bậc 6 (tr. 117)
- Chú thích 50: từ hợp âm C đi ngay tới kết ở E mol thì cứng, vì đi từ hợp âm chủ sang hợp âm trên quãng 3 lớn của nó là cứng. Nên chen hợp âm A, G hoặc hợp âm 6 trên E vào giữa.
::scan kirnberger #191,#192 | Kết sang E mol từ hợp âm C: cách làm mềm (chú thích 50, tr. 114)
- Áp dụng được cho mọi giọng khác, và dùng làm công thức để chuyển nhanh sang giọng xa. Cách tốt nhất là đặt trước hợp âm át của chủ mới một hợp âm Unterdominante, Unterterz hay Septime của chủ mới.

### Lừa tai [^kirnberger-1774, tr. 117 – 118]
::scan kirnberger #199 | Báo G dur rồi không kết vào đó (tr. 117)
::scan kirnberger #200 | Kết vào A mol nhưng thêm quãng 7 nhỏ và quãng 3 lớn ngay: đã sang giọng tiếp (tr. 118)
::scan kirnberger #201 | Bỏ hợp âm giải quyết, đi thẳng tới một át khác (tr. 118)
- Ông viết rằng như vậy, ở chỗ biểu cảm cần, ta có thể "dẫn tai từ chờ đợi này sang chờ đợi khác bao lâu tuỳ ý và giữ nó trong bất an".
::scan kirnberger #202 | Bass cromatic: rời ngay giọng vừa tới, thay hợp âm át bằng thể đảo 1 (tr. 118)

## 5. Bảy luật chung [^kirnberger-1774, tr. 118 – 120]
1. Trụ vững ở giọng chính vài ô, chỉ dùng hợp âm của âm giai diatonic giọng ấy: 6, 8, 12 ô hay hơn tuỳ độ dài bản.
2. Chuyển sang một giọng gần, tự nhiên nhất là **Ober-Dominante**, trực tiếp hay vòng qua giọng khác (mỗi giọng đi qua chỉ một, hai ô).
3. Ở Ober-Dominante 6, 8 ô hay hơn, rồi sang Ober- hay Unter-Mediante và cũng ở lại đó.
4. Sang các giọng gần chưa ở.
5. Cuối cùng sang một trong những giọng xa nhất, ở vài ô, rồi qua hai, ba giọng (ở rất ngắn) để về giọng chính. Trước khi kết, dẫn về Ober-Dominante, ở lại một chút, rồi kết vào chủ.
6. Bản rất dài mà giọng chính đã phai trong trí nhớ: đặt một **Point d'Orgue** trên át trước kết chính, để khao khát về giọng chính càng mạnh.
7. Cũng có thể đặt Point d'Orgue sau khi đã kết một lần, rồi lặp lại kết chính.

Trong các sơ đồ dưới đây, nốt vuông là giọng ở lại 6 – 8 ô trở lên; nốt trắng có gạch là giọng chỉ đi lướt qua (một, tối đa hai ô); nốt đen là chỗ chuẩn bị kết hay chỗ thật sự dời sang giọng mới.
::scan kirnberger #203,#204,#205 | Từ giọng chính sang Ober-Dominante: trực tiếp; qua một giọng (A mol hay D mol); qua nhiều giọng (tr. 120)
::scan kirnberger #206 | Mẫu chuyển giọng cho một bản dài (tr. 120)
`,
  },
  {
    slug: 'chuyen-giong-xa-kirnberger',
    title: 'Chuyển giọng xa, đột ngột và enharmonic (Kirnberger, Abschnitt 8)',
    category: 'harmony',
    aliases: ['chuyển giọng xa Kirnberger', 'chuyển giọng enharmonic Kirnberger', 'Septnonenaccord', 'enharmonische Rückung', 'plötzliche Ausweichung', 'Froberger hợp âm lạ'],
    summary: 'Abschnitt 8 (tr. 121 – 133): coi giọng phụ là giọng chính mới để đi xa thêm hai bậc; bảng chuyển giọng xa cho giọng trưởng và giọng thứ; báo giọng chính mới bằng kết kéo dài và lặp chủ đề; đường nhanh sang giọng xa (coi hợp âm át như hợp âm chủ); đổi vai âm bass theo "ký số tự nhiên của âm giai"; hợp âm 7 – 9 thứ (7 giảm) và bốn âm gốc của nó; Rückung enharmonic; chuỗi hợp âm 7 giảm từ Clavierübung của J. S. Bach; Marcello, C. P. E. Bach, Froberger.',
    refs: [KIRNBERGER_SRC],
    body: `
Abschnitt 8 bắt đầu bằng nhận xét rằng các nhà hoà âm thạo nghề không phải lúc nào cũng bằng lòng với "một lối chuyển giọng rụt rè như vậy". Họ đi sang những giọng xa, có khi mất hẳn giọng chính khỏi tai, rồi đúng lúc lại dẫn về. Đôi khi chính biểu cảm đòi một bước chuyển đột ngột [^kirnberger-1774, tr. 121].

## 1. Đi xa dần [^kirnberger-1774, tr. 121 – 124]
- Nguyên tắc là coi một giọng đã chuyển tới như giọng chính mới, rồi chuyển tiếp sang các giọng họ hàng của nó.
- **Bước 1.** Coi G dur là giọng chính thì có thêm D dur và H mol. Coi F dur là giọng chính thì có thêm B dur và G mol. Mỗi giọng và giọng nằm dưới nó quãng 3, ở thể đối lập, có cùng các dây (C dur và A mol, D dur và H mol…).
- **Bước 2.** Từ D dur có thêm A dur và Fis mol; từ B dur có thêm Es dur và C mol.
- Ông dừng ở đó, vì đi xa hơn là quá xa. Theo ông, những bản chuyển giọng vòng tròn qua mọi giọng "chỉ để làm của lạ, ngoài ra không dùng vào đâu được".
::scan kirnberger #207 | Chuyển giọng xa nhất khi giọng chính là giọng trưởng: chuyển trực tiếp, bậc xa thứ nhất, bậc xa thứ hai (tr. 122)
::scan kirnberger #208 | Bảng tương tự cho giọng chính là giọng thứ (tr. 123)
- Để khỏi cứng: không vào giọng bậc 2 trước khi đã qua bậc 1, không vào bậc 3 trước bậc 2. Chẳng hạn, từ C dur không sang D dur hay A dur trước khi đã có D mol và A mol.
- **Báo cho tai biết giọng phụ đang thành giọng chính mới**: ở lâu, chuẩn bị kết qua nhiều ô; hoặc sau khi kết, lặp lại *Hauptsatz* (chủ đề mở đầu) ở giọng mới y như ở giọng chính.
::scan kirnberger #209,#210 | Fis được nghe nhiều lần trước kết vào G, rồi chủ đề lặp lại ở G (tr. 123 – 124)

## 2. Đường nhanh sang giọng xa [^kirnberger-1774, tr. 124 – 127]
- Lấy hợp âm át của một giọng gần, chẳng hạn H dur là át của E mol. Không kết vào chủ của nó mà coi chính hợp âm át ấy như hợp âm ba của một chủ mới. Từ đó đi một bước vào bất kỳ hợp âm nào trong âm giai của chủ mới, như Fis dur hay Dis mol.
::scan kirnberger #211 | Bảng: hàng trên là các giọng gần của C dur / A mol; cột đầu là hợp âm át cần cho mỗi giọng; các ô còn lại là giọng xa đi tới được (tr. 125)
- Muốn xa hơn nữa thì lặp lại thủ tục, chẳng hạn C dur đến Dis mol đến Cis dur.
- Ông dặn: chỉ dùng ở chỗ biểu cảm đòi, khi tâm hồn phải được dẫn nhanh từ cảm xúc này sang cảm xúc khác. Bản có một xúc cảm suốt từ đầu đến cuối thì không dùng.
- Kết chính thức vào giọng xa thì dùng công thức trong bảng ở Abschnitt 7, thay chủ cho phù hợp. Chẳng hạn, đứng ở E dur thì công thức C dur sang D mol thành E dur sang Fis mol. Thể đảo 1 của hợp âm chuyển thường tốt hơn.
::scan kirnberger #212 | Sang H mol một cách khó nhận ra nhờ nối âm (tr. 127)

### Đổi vai âm bass [^kirnberger-1774, tr. 127 – 129]
- Phương pháp chung: lấy âm bass của một hợp âm bất kỳ, không coi nó là bậc của chủ hiện tại mà là một bậc của chủ khác. Cho nó hoà âm tự nhiên của bậc ấy theo "ký số tự nhiên của âm giai", rồi đi tới chủ mới.
- Chú thích 55 định nghĩa ký số tự nhiên: ký số mỗi âm của âm giai sao cho hợp âm trên nó là hợp âm ba, hợp âm 7, hoặc thể đảo của chúng trên Tonica và hai Dominante.
::scan kirnberger #213 | Ký số tự nhiên của âm giai trưởng và âm giai thứ (chú thích 55, tr. 127)
::scan kirnberger #214 | Trên hợp âm H (bậc 7 của C dur), coi H là bậc 2 của A dur: hoà âm 6/4/3 rồi vào A (tr. 128)
- Ở ví dụ này, quãng 3 lớn của H đổi thành quãng 3 nhỏ, tức quãng 7 của át E; quãng 6 lấy lớn vì nó là dẫn âm gis. Ai thấy đánh quãng 3 nhỏ tự do như vậy là cứng thì có thể đánh nó ở hợp âm trước.
::scan kirnberger #215 | Đánh quãng 3 nhỏ từ hợp âm trước (tr. 128)
::scan kirnberger #216,#217 | a H là bậc 7 của A mol, sang Cis mol; b C là quãng 7 của D dur; c H mang 6/4/2 thay F mang 4/2 trong C dur đi xuống, sang F dur; d hợp âm H dur thay C dur trong âm giai H mol đi xuống, sang Gis mol (tr. 128 – 129)

## 3. Enharmonic [^kirnberger-1774, tr. 129 – 132]
- Ông gọi đây là "một đường nhanh và phần nào bạo lực" sang những giọng rất xa. Đường này đi qua hợp âm 7 – 9 thứ (*Septnonenaccord*). Hợp âm 7 giảm chính là hợp âm này bỏ âm gốc, gồm ba quãng 3 nhỏ chồng lên nhau.
::scan kirnberger #218 | Hợp âm 7 – 9 thứ trên D, át của G (tr. 129)
- Không đổi dây nào, hợp âm này nhận được bốn âm gốc khác nhau. Đổi es (hay b) thành dis thì âm gốc là H, dẫn tới E. Đổi c thành his thì âm gốc là Gis, dẫn tới Cis. Đổi fis thành ges thì âm gốc là F, dẫn tới B. Vậy "kết thẳng vào bốn giọng".
::scan kirnberger #219 | Bốn âm gốc của cùng một hợp âm 7 giảm (tr. 130)
::scan kirnberger #220 | Dùng thể đảo 1 (quãng 9 thành quãng 7) và đổi es thành dis: kết vào E thay vì G; ví dụ hai kết vào B (tr. 130)
- Một **Rückung** enharmonic luôn là thế này: một quãng trong hợp âm 7 giảm lúc là quãng 2 tăng, lúc là quãng 3 nhỏ (hay ngược lại). Hợp âm đổi bản chất và đòi một đường đi khác.
- Từ một hợp âm 7 giảm, cho bass lên hay xuống nửa cung là được một hợp âm 7 giảm khác, tức của âm gốc nằm quãng 5 dưới hay trên, và lại mở ra bốn giọng mới.
::scan kirnberger #221 | a tới G, B, Cis, E; b (gốc quãng 5 dưới) tới C, Es, Fis, A; c (gốc quãng 5 trên, bass lên nửa cung) tới D, F, Gis, H (tr. 131)
- Chuỗi như vậy có thể dài. Ông lấy hai ví dụ "từ *Clavierübungen* của J. S. Bach" và kết luận: "từ bất kỳ hợp âm nào trong một giọng, đi vài bước là tới bất kỳ hợp âm nào trong toàn bộ hai mươi bốn giọng".
::scan kirnberger #222 | Chuỗi hợp âm 7 giảm từ Clavierübung của J. S. Bach (tr. 132)
- Muốn làm dịu bước chuyển: lặp lại hay đảo hợp âm 7 giảm đến khi tai không còn biết quãng nào là quãng 3 nhỏ, quãng nào là quãng 2 tăng; hoặc nối âm.
::scan kirnberger #223 | Làm dịu bằng lặp, đảo và nối âm (tr. 132)

## 4. Thận trọng và bất ngờ [^kirnberger-1774, tr. 132 – 133]
- Đường enharmonic không thật sự cần cho chuyển giọng nhanh. Ngày trước, nhất là thời Marcello, chúng được dùng rất nhiều, có lẽ đôi khi chỉ để chính người sành hoà âm cũng khó đoán cách xử lý và khó đưa hợp âm về hoà âm gốc thật.
- Chú thích 57: ngày nay người ta bắt đầu rời bỏ những "trò khéo" kiểu đó, như chuỗi dài thể đảo hợp âm nghịch, bỏ giải quyết, đánh nghịch âm mới không chuẩn bị, đổi quãng 3 lớn thành nhỏ. Ông dẫn "Herr Capellmeister Bach" ([[carl-philipp-emanuel-bach|C. P. E. Bach]]), phần 2 cuốn *Versuch*, chương 38, khen thị hiếu hiện nay vì chỉ ít khi dùng những điều lạ ấy, và không bao giờ dùng khi không cần.
- Muốn gây bất ngờ, "làm người nghe sửng sốt" thì có thể từ hợp âm 7 hay thể đảo của nó nhảy thẳng tới một giọng lạ.
::scan kirnberger #224 | Bước nhảy bất ngờ từ hợp âm 7 sang giọng lạ (tr. 133)
- Mạnh nhất là đi tới hợp âm rất lạ chỉ bằng hợp âm ba. Người xưa làm việc này rất khéo, ngay từ trước khi có các quãng cromatic. "Ai biết tác phẩm của Froberger sẽ thấy ông đạt được hiệu quả lớn thế nào nhờ chọn khéo những hợp âm nghe lạ mà không quá xa giọng chính."
::scan kirnberger #225 | Đi tới giọng khá xa chỉ bằng hợp âm ba và thể đảo (tr. 133)

## Đọc thêm
- Hợp âm 7 giảm trong thư viện: [[hop-am-bay-giam]].
`,
  },
  {
    slug: 'giai-dieu-va-nghich-cheo-kirnberger',
    title: 'Giai điệu hợp hoà âm, bước cấm và đối nghịch chéo (Kirnberger, Abschnitt 9)',
    category: 'harmony',
    also: ['composition'],
    aliases: ['Querstand', 'đối nghịch chéo Kirnberger', 'unharmonischer Querstand', 'bước nhảy cấm Kirnberger', 'quãng tăng trong giai điệu', 'harmonische Fortschreitung'],
    summary: 'Abschnitt 9 (tr. 134 – 141): giai điệu một bè cũng chịu luật hoà âm vì tai so âm sau với âm trước; hai lý do loại bước đi; luật không đi bằng quãng tăng trừ khi tới dẫn âm rồi lên chủ; chen âm giữa không cứu được bước cấm; nhảy quãng 6 lớn, quãng giảm; giai điệu mang hoà âm sẵn; đối nghịch chéo khi hai quãng 3 lớn đi song song; và cái khó của chuỗi quãng 3 ở bốn bè.',
    refs: [KIRNBERGER_SRC],
    body: `
Trước khi đem hoà âm vào việc viết bản nhạc, Kirnberger xét **hoà âm trong chuỗi các âm nối nhau** [^kirnberger-1774, tr. 134]. Đối chiếu: [[giai-dieu]], [[dan-giong]].

## 1. Vì sao giai điệu cũng chịu luật hoà âm [^kirnberger-1774, tr. 134 – 135]
- Khi âm sau vang lên, tai vẫn còn giữ âm trước nên đem chúng ra so. Vì thế có bước đi dễ và dễ chịu, có bước khó, thậm chí khó chịu. Có cả hiện tượng giống việc giải quyết nghịch âm: hát âm giai đi lên tới quãng 7 lớn thì ta cảm thấy âm ấy dẫn tới quãng 8, như đã nghe trước quãng 8.
- Có hai lý do để loại một bước đi. Một là bước ấy đi ngược điều tai chờ đợi: đi lên thì sau quãng 7 lớn phải là quãng 8; đi xuống trong điệu thức phrygisch thì sau quãng 2 phải là đồng âm. Hai là bước ấy nghịch mạnh nên khó hát, như tritonus F – H.
- Lối viết nghiêm cấm những bước này. Lối tự do thì cho phép, và chúng thường hay vì giúp biểu cảm, nhất là khi diễn tả "những cảm xúc không dễ chịu". Vậy hầu hết luật ở đây có ngoại lệ vì biểu cảm, miễn là tránh được cái hoàn toàn khó chịu hay không thể hát.
- Giai điệu dễ và dễ nghe nhất là giai điệu đi bậc diatonic thuần. Lý do cũng giống lý do ta thích hoà âm thuận: tỉ lệ đơn giản nhất.

## 2. Luật chính: quãng tăng [^kirnberger-1774, tr. 135 – 137]
**Không bao giờ đi bằng quãng tăng**, trừ khi quãng tăng dẫn tới một âm mà từ đó đi lên một bậc vào chủ mới, tức âm ấy là dẫn âm.
::scan kirnberger #226 | Không được: quãng 2 tăng, quãng 4 tăng, quãng 5 tăng, quãng 6 tăng, đi lên và đi xuống (tr. 135)
- Chú thích 60: "vài nhà nghiền ngẫm âm thanh" có nói đến quãng 3 tăng, nhưng theo ông đó "thật ra chỉ là tưởng tượng".
::scan kirnberger #227 | Cả bước nhảy quãng 7 lớn (tr. 136)
::scan kirnberger #228,#229 | Được: âm tới là dẫn âm và đi lên chủ (quãng 2 tăng, 4 tăng, 5 tăng, 6 lớn) (tr. 136)
- Chen âm vào giữa không biến bước cấm thành bước tốt.
::scan kirnberger #230,#231 | Chen âm giữa vẫn là bước cấm (tr. 136)
- Quãng 4 tăng đi được nếu sau đó lên hoặc xuống nửa cung. Chú thích 61: trong giọng thứ, sau quãng 4 tăng mà xuống một cung thì rất khó hát, nên không được.
::scan kirnberger #232 | Quãng 4 tăng rồi đi nửa cung (tr. 137)
::scan kirnberger #233 | Đồng âm tăng và quãng 8 tăng được khi chỉ là nốt lướt, nhưng không được trong lối nặng hay nhịp chậm (tr. 137)
- Ngày trước người ta cấm nhảy quãng 6 lớn, cả lên lẫn xuống. Nay quãng này được dùng không ngại, nhưng phải tránh khi hoà âm khiến ca sĩ gần như không thể hát trúng. Điều này cũng có thể xảy ra với những quãng vốn được phép.
::scan kirnberger #234 | Quãng 6 lớn gần như không hát trúng trong hoà âm này (tr. 137)
::scan kirnberger #236,#237 | Chuyển một âm lên hay xuống quãng 8 biến bước cấm thành bước được (tr. 138)

## 3. Quãng giảm [^kirnberger-1774, tr. 138 – 139]
- Quãng giảm phần lớn cho bước đi xấu. Đi lên fis – b hay đi xuống b – fis đều không được, trừ khi đi qua g, vì fis là dẫn âm của g và gợi chờ đợi g.
::scan kirnberger #238 | Quãng giảm: cấm, và cách đi qua dẫn âm (tr. 138)
- Chú thích 62: các thầy cũ cấm cả hai bước; thầy mới cho phép. Quãng 4 giảm c – gis đi xuống dễ hát hơn đi lên. Xưa cấm cả nhảy quãng 5 giảm, nay dùng không ngại.
- Nhảy quãng 4 giảm gis – c dễ hơn nếu bass cho nghe âm a, âm lẽ ra đi sau gis.
::scan kirnberger #239 | Bass cho nghe a làm bước gis – c dễ hơn (tr. 139)
- Giai điệu một bè mà tự mang hoà âm, nghe như hai hay ba bè, thì bước cấm không còn khó chịu.
::scan kirnberger #240,#241 | Giai điệu mang hoà âm sẵn: bước cấm không còn khó chịu (tr. 139)

## 4. Đối nghịch chéo [^kirnberger-1774, tr. 139 – 141]
- Có lúc mỗi bè đều đi tốt, hoà âm từng hợp âm không có lỗi, vậy mà so hai bè với nhau lại nghe khó chịu. Người ta gọi đó là **đối nghịch chéo không hoà âm** (*unharmonischer Querstand*).
::scan kirnberger #242 | Hai quãng 3 lớn liền đi song song: tritonus chéo nghe rõ (1), ít hơn (2), không (3); đi ngược hướng thì tốt (tr. 139 – 140)
::scan kirnberger #243 | Quãng 5 tăng chéo: "không tốt – bớt dở – tốt" (tr. 140)
- Hai quãng 3 lớn liền nhau vẫn được nếu hai bè đi nửa cung, hoặc nếu có bè thứ ba nối âm.
::scan kirnberger #244 | Hai quãng 3 lớn liền được: hai bè đi nửa cung, hay có bè thứ ba nối âm (tr. 140)
- Tốt nhất là quãng 3 lớn xen với quãng 3 nhỏ.
::scan kirnberger #245 | Quãng 3 lớn và quãng 3 nhỏ xen kẽ (tr. 140)
- Chuỗi nhiều quãng 3 liền rất khó viết thành bốn bè mà tránh được quãng 5, 8 cấm. Ông thách người đọc thử.
::scan kirnberger #246 | Bài tập của Kirnberger: viết bốn bè cho đoạn này (tr. 141)
`,
  },
  {
    slug: 'doi-am-don-kirnberger',
    title: 'Đối âm đơn từ hai đến sáu bè (Kirnberger, Abschnitt 10)',
    category: 'polyphony',
    also: ['harmony'],
    aliases: ['einfacher Contrapunkt', 'đối âm đơn Kirnberger', 'chorale bốn bè Kirnberger', 'xếp chặt thưa Kirnberger', 'Orgelpunkt Kirnberger', 'hai bè concertato', 'Bach vượt mọi nhà soạn nhạc'],
    summary: 'Abschnitt 10 (tr. 141 – 189): từ nguyên chữ contrapunctus; đối âm đơn giản và hoa mỹ, đơn và kép; vì sao bắt đầu bằng bốn bè; bốn nguồn lỗi và ba luật chuyển động; xếp hoà âm theo chuỗi bồi âm; liền mạch và đa dạng hoà âm (chống đơn điệu); chỗ quãng 5 liền được chấp nhận; bè vượt và violone 16 feet; mỗi bè một giai điệu, lời khen J. S. Bach; ba bè, hai bè, nhiều bè; nhân đôi; các chorale mẫu bốn, năm, sáu bè.',
    refs: [KIRNBERGER_SRC],
    body: `
## 1. Đối âm là gì [^kirnberger-1774, tr. 141 – 142]
- Trước khi có nốt nhạc như ngày nay, âm được ghi bằng những chấm đặt trên các dòng kẻ, mỗi dòng ứng với một dây. Khi viết thêm một bè, người ta đặt chấm đối với chấm, nên mới có chữ *contrapunktiren*. Đối âm là "nghệ thuật thêm một hay nhiều bè vào một giai điệu cho sẵn theo luật của hoà âm tốt".
- **Đối âm đơn** chỉ xét hoà âm thuần và cách các bè đi như đã viết. **Đối âm kép** viết sao cho có thể đặt một hay nhiều bè cao lên hay thấp xuống (quãng 2, 3, 4…) mà hoà âm vẫn thuần. Đối âm kép để dành cho Phần II. Xem [[doi-am-kep]].
- **Đối âm đơn giản** hay "đều" (*schlecht, gleich*): mỗi nốt của Cantus firmus có một nốt cùng trường độ ở bè kia. **Đối âm hoa mỹ** (*verziehrt*, *ungleich*): nhiều nốt đối một nốt. Hiểu chắc loại đầu thì loại sau ít khó. Lời khuyên của ông: đừng viết bản "figurirte" hay "galant" trước khi đối âm đơn giản của mình đã sạch hoàn toàn.
- **Bắt đầu bằng bốn bè**, chứ không bằng hai bè như hệ [[doi-am-5-loai|năm loại]]. Lý do: hoà âm đầy đủ là bốn bè, nên viết hai, ba bè thì luôn thiếu một phần. Chỉ khi đã nắm vững bốn bè, ta mới phán đoán được nên bỏ gì.

## 2. Luật [^kirnberger-1774, tr. 142 – 144]
- Đối âm ở đây là một chuỗi hợp âm đầy đủ. Muốn viết đúng và sạch thì: hợp âm phải nối tốt; mỗi bè phải hát trôi và đi sạch; các bè hợp lại phải nghe sạch, không có bước nào khó chịu.
- Lỗi có bốn nguồn: thiếu liền mạch; quãng 8, quãng 5 liền giữa hai bè (làm giai điệu "trống rỗng, mơ hồ"); bước khó hát hay không hợp hoà âm trong một bè; đối nghịch chéo giữa hai bè.
- **Chuyển động**: song song (cùng lên hay cùng xuống) và ngược hướng. "Chuyển động xiên", khi một bè đứng và một bè đi, được vài người tách riêng; Kirnberger gộp nó vào chuyển động ngược hướng. Ba luật:
  1. Từ quãng hoàn toàn (8, 5) tới quãng hoàn toàn: đi ngược hướng hoặc xiên.
  2. Từ quãng không hoàn toàn tới quãng hoàn toàn: cũng vậy.
  3. Từ quãng hoàn toàn tới không hoàn toàn, hoặc giữa hai quãng không hoàn toàn: mọi kiểu chuyển động đều được.
- Ông lưu ý: sạch chưa đủ, vì bè viết sạch vẫn có thể nhạt, trống hay cứng. Ở phần này "chưa nói đến sức biểu cảm".

## 3. Xếp chặt và xếp thưa [^kirnberger-1774, tr. 144 – 145]
- Âm của một dây đàn thuần là hỗn hợp nhiều âm hoà vào một âm chính (các bồi âm 1, ½, ⅓, ¼, ⅕…). Theo ông, chính sự pha trộn hài hoà ấy làm nên vẻ dễ nghe của âm.
- Từ đó suy ra: âm trầm xếp thưa, âm cao xếp chặt. Giữa C và c tự nhiên không cho nghe âm nào; giữa c và c' chỉ có g; giữa c' và c'' có ba âm; lên cao nữa thì có nhiều âm chỉ cách nhau nửa cung.
- Luật cụ thể: giữa âm bass thấp nhất và quãng 8 của nó không đặt âm nào; âm tiếp theo không gần hơn quãng 5; ở quãng 8 thứ ba không gần hơn quãng 3; cao hơn thì xếp chặt được (quãng 8 hai gạch có thể có quãng 2 lướt, quãng 8 ba gạch có thể có nửa cung lướt).
- Cách xếp tệ nhất là bè giữa dưới nằm sát bass mà hai bè trên lại xa bè giữa. Bè trên lên rất cao thì bè giữa dưới và bass cũng phải lên theo. Bass thường không cách bè ngoài cùng quá hai quãng 8, trừ khi có nhiều bè giữa lấp khoảng trống.

## 4. Liền mạch và đa dạng [^kirnberger-1774, tr. 145 – 148]
::scan kirnberger #247 | a quãng hoàn toàn ở bè trên khiến chỗ nào cũng dừng được; b chủ yếu quãng 3 nên liền hơn; c có nốt treo nên chặt nhất (tr. 146)
::scan kirnberger #248 | Bass ký số trông đa dạng mà tai chỉ nghe một hoà âm lặp lại: xem bass nền (tr. 146)
- Ông cảnh báo về sự **"đơn điệu đáng ghét"** mà nhiều nhà soạn mới mắc: nằm nhiều ô trên một hoà âm, chỉ đổi qua hợp âm 6.
- Một âm lặp lại trong giai điệu có thể lần lượt là quãng 3, 6, 5, 8 của những âm gốc khác nhau, nên hoà âm vẫn đổi được. Lặp lại một đoạn giai điệu thì đổi hoà âm hoặc chuyển vị nó. Thậm chí có thể lấy hoà âm từ giọng khác. Chú thích 65: biết đối âm kép thì dễ đa dạng hơn, như một ví dụ của Capellmeister Graun.
::scan kirnberger #249,#250 | Biến đổi bass của một đoạn của Graun nhờ đối âm kép (chú thích 65, tr. 147)
- Bass có thể đứng vài ô. Nhưng tránh thói quen xấu chặt nốt bass trắng hay đen thành đen, móc đơn, móc kép, khiến phần đệm thành "một kiểu đánh trống".
- Các nhà soạn lớn đôi khi để bass đứng nhiều ô, nhưng ở bè trên họ đổi hoà âm "hấp dẫn". Người không hiểu điều đó thì vô ích khi cố che sự đơn điệu bằng cách đổi piano và forte liên tục. Bè cao nhất không được giữ hay lặp một âm quá hai, tối đa bốn ô.
- Ông khuyên học tác phẩm nhiều bè của [[george-frideric-handel|Händel]], [[johann-sebastian-bach|Bach]] và Graun, nhưng phải thạo đối âm kép trước.

## 5. Đi sạch [^kirnberger-1774, tr. 148 – 156]
- Quãng 3 không bao giờ bỏ khỏi hoà âm. Vì vậy trong bốn bè, hợp âm 6 không nhân đôi bass, vì làm thế thì phải bỏ quãng 6 hoặc quãng 3.
::scan kirnberger #251 | Sai: hợp âm C đảo 1 nhân đôi bass, thiếu quãng 6 hoặc quãng 3 (tr. 149)
- Nhiều quãng 4 liền nhau khó chịu không kém quãng 5 liền khi bè giữa dưới xa hai bè trên và gần bass. Khi các bè trên gần nhau và không xa bass thì đặt bao nhiêu quãng 4 liền cũng được.
- Có khi ta "nghe" quãng 5, 8 mà trên giấy không có: hai bè trên do cùng một loại nhạc cụ chơi, tai lẫn violin 1 với violin 2.
::scan kirnberger #252,#253 | Đoạn này nghe như thể viết theo cách thứ hai (tr. 149 – 150)
- **Quãng 5 liền đôi khi chấp nhận được**: khi từ quãng 5, bass đi lên quãng 4, nhất là quãng 5 giữa Tenor và bass.
::scan kirnberger #254 | a → b → c: chuỗi quãng 5 được chấp nhận nhờ bass nhảy quãng 4; d nhờ nốt bass lướt (tr. 150)
- Nhà hoà âm giỏi chỉ cho phép điều này khi bất đắc dĩ. Ông nói ra để người trẻ không tưởng rằng thấy ở bậc thầy thì không cần nghiêm nữa, vì bậc thầy biết cách "che" lỗi. Không thể biện hộ một chỗ quãng 5 liền bằng một chỗ trông giống ở một bậc thầy.
::scan kirnberger #255,#256 | Không biện hộ được bằng một đoạn trông giống ở một bậc thầy (tr. 151)
::scan kirnberger #257,#258 | Thà để hoà âm thiếu còn hơn (tr. 151 – 152)
- Ở ba bè, bước nhảy quãng 4 không che được quãng 5, 8, nên chỉ dùng trong đối âm "khéo". Từ năm bè trở lên thì không ngại, và đi ngược hướng luôn tốt nhất.
- Quãng 5 đúng tiếp theo quãng 5 giảm được chấp nhận, nhất là khi đi xuống.
::scan kirnberger #259 | Quãng 5 đúng và quãng 5 giảm liền nhau: "tốt – kém tốt hơn" (tr. 152)
- Tuy vậy, ông viết: "J. S. Bach có một thính giác tinh tế đến mức đôi khi cả điều này cũng làm ông khó chịu". Bach tránh quãng 5 đúng đi sau quãng 5 giảm bằng cách nhân đôi quãng 5 trong hợp âm ba. Còn Capellmeister Graun thì chọn ngược lại: thà để quãng 5 giảm.
::scan kirnberger #260,#261 | J. S. Bach nhân đôi quãng 5 để tránh quãng 5 đúng sau quãng 5 giảm (tr. 152)
::scan kirnberger #262,#263 | Graun thích cách thứ hai: thà quãng 5 giảm ở * hơn quãng 5 đúng ở ** (tr. 153)
::scan kirnberger #264 | Tránh quãng 5 bằng cách cho hai bè cùng vào quãng 3 lớn hoá biến: không tốt, và bè trên bass không hát được (tr. 153)
::scan kirnberger #265 | Quãng 5 và quãng 8 đi ngược hướng để tránh quãng 5 ẩn: được (tr. 153)
- **Bè vượt** được dùng để tránh quãng 5, 8, hay tránh bước quãng 2 tăng, 4 tăng.
::scan kirnberger #266,#267,#268 | Bè vượt để tránh bước cấm; ở γ hai quãng 5 trong hợp âm 2 không khó chịu (tr. 154)
::scan kirnberger #269,#270 | "Đúng – sai"; α bass vượt tạo hợp âm ba hay hợp âm 6 thì được; β tenor xuống dưới bass tạo 6/4 ở cuối câu thì không (tr. 155)
- Giới hạn trên chỉ áp dụng cho hợp xướng bốn bè hát không có organ 16 feet hay violone. Có violone hay organ trầm che thì tenor xuống dưới bass được.
::scan kirnberger #271,#272 | Sai nếu không có violone; đúng nếu có bass thấp hơn che (tr. 156)
- Trên organ, harpsichord hay clavier không nghe được bè vượt, nên quãng 5, 8 tránh bằng cách vượt bè vẫn hiện ra trong tai.

## 6. Mỗi bè một giai điệu [^kirnberger-1774, tr. 156 – 160]
- Cho nhiều bè đi quãng 8 với nhau thì không phải là viết bốn bè. Chú thích 66 lấy ví dụ một dàn nhạc trên giấy có mười sáu "bè" (violin, oboe, flute, viola, violone… đi đồng âm hay quãng 8 với Discant, Alt, Tenor, Bass), nhưng thực chất chỉ có ba bè.
- Ông viết: "Trong toàn bộ khoa viết nhạc không gì khó hơn điều này: mỗi bè trong bốn bè không chỉ có giai điệu riêng trôi chảy, mà tất cả còn giữ cùng một tính cách, để hợp lại thành một tổng thể hoàn hảo. Ở điểm này, cố Capellmeister Bach ở Leipzig có lẽ đã vượt mọi nhà soạn nhạc trên đời." Vì thế ông khuyên lấy chorale và các tác phẩm lớn của Bach làm mẫu tốt nhất. Ông cũng đề xuất một bài thử: viết alto và tenor cho soprano và bass của một chorale của Bach, sao cho hai bè thêm vào hát được và biểu cảm như hai bè kia. Xem [[phoi-chorale-kieu-bach]].
- Chú thích 67: Kirnberger cho biết ông quyết định sắp in một tuyển tập một trăm chorale của Bach.
- Giai điệu tốt nhờ chủ yếu đi bằng bước nhỏ. Nhiều nhảy lớn thì giai điệu mất duyên và các bè "chạy loạn vào nhau". Điều này không gói được thành luật, nên ông khuyên học kỹ tác phẩm của "những nhà soạn cổ điển lớn nhất" của ta.
::scan kirnberger #273 | Chorale "Von Gott will ich nicht lassen": tenor gần như không hát được (quãng 2 tăng c – dis, quãng 5 tăng dis – g; alto quãng 4 tăng fis – c) (tr. 158)
::scan kirnberger #274 | α cis – e qua g: sai, không hát được; β phải nghe hoà âm D trước (tr. 158)
- Đừng để một bè nổi bật hẳn làm các bè khác thành phần đệm, vì điều đó trái bản chất của viết nhiều bè. Chú thích 68 chê những bản trio mà bè 1 làm lu mờ các bè khác: đó là lỗi của nhà soạn muốn khoe bè hay nhạc cụ của chính mình.
- Bè trên với bass phải sạch nhất và hoà âm "hấp dẫn" nhất, vì tai nhạy nhất với âm cao. Hợp nhất cho bè trên là quãng 3 và quãng 6 xen kẽ; đôi khi quãng 5; hiếm hơn quãng 8. Theo "các nhà hoà âm giỏi nhất", hoà âm luôn kém đi khi quãng 8 của bass nằm ở bè ngoài cùng.
- Bè trên phải tránh cả quãng 8, 5 lướt với bass. Với bè giữa thì ít khắt khe hơn, dù tai tinh vẫn nghe ra quãng 5 lướt. Ông viết rằng "cố Bach" đôi khi tránh cả quãng 5 ẩn ở bè giữa bằng cách nhân đôi quãng 5 thay quãng 8.
::scan kirnberger #275 | Bach nhân đôi quãng 5 thay quãng 8 để tránh quãng 5 ẩn ở bè giữa (tr. 159)
::scan kirnberger #276 | Đôi khi phải lấy quãng 5 thay quãng 8 sau quãng 3 lớn của át (tr. 160)
- Quãng 3 lớn của át thường đi lên quãng 8. Chorale có trombone, và cornetto hay trumpet thổi Discant: nếu trombone alto giữ quãng 3 của át mà không lên quãng 8 thì rất khó chịu; nhảy xuống quãng 3 lớn càng tệ, ca sĩ hát rất khó. Chorale mà alto nhảy như vậy chỉ chấp nhận ở hợp xướng rất đông hay có nhạc cụ đi kèm. Tenor được tự do hơn.

## 7. Chorale mẫu bốn bè [^kirnberger-1774, tr. 161 – 169]
Chú thích 69: các chorale này gần như chỉ dùng hợp âm ba và hợp âm 6, vì lối này đòi thận trọng nhất về quãng 5, 8. Ở đây không đòi mọi bè có giai điệu đặc biệt hay, chỉ cần tránh quãng 5, 8 và bước cấm, và không vượt tầm giọng. Cùng chú thích ghi tầm của bốn giọng hợp xướng bằng ký hiệu cao độ cũ (bass "có thể xuống tới D không ngại").
::scan kirnberger #278 | Chorale bốn bè, Cantus firmus I (tr. 161)
::scan kirnberger #279,#280,#281,#282 | Cùng Cantus firmus, đặt ở các bè khác (tr. 162 – 163)
::scan kirnberger #283,#284,#285,#286 | Cantus firmus II và III (tr. 164 – 165)
::scan kirnberger #287,#288,#289,#290 | Cantus firmus IV (tr. 166 – 167)
::scan kirnberger #291,#292,#293,#294,#295 | Các chorale bốn bè còn lại (tr. 168 – 170)

## 8. Ba bè [^kirnberger-1774, tr. 170 – 174]
- Bè trên cách bass hơn quãng 10 thì không đi quãng 4 liên tiếp. Đẩy bass lên một quãng 8 thì được, nhưng vẫn không cứu được nếu bè trên do người hát còn bass do nhạc cụ chơi. Ông viết: "kinh nghiệm cho thấy, kể cả với dàn nhạc tốt nhất, người ta hầu như chỉ nghe tiếng ca sĩ". Vậy hai bè trên phải viết sao cho bỏ bass đi vẫn đúng: tránh chuỗi quãng 6 (vì sẽ thành quãng 4 ở hai bè trên). Hai bè concertato mà luôn đi quãng 3 và quãng 6 thì giai điệu "khá nghèo".
::scan kirnberger #296 | Hai bè trên cách xa bass đi quãng 4: rất dở (tr. 171)
- Chú thích 73: một bản duet có hai bè concertato và bass phải hay như hai bè sạch khi không có đệm. Chỉ người đã luyện đủ fugue, mô phỏng và canon mới làm được. Theo ông, mẫu hoàn hảo nhất là tác phẩm của Händel, Bach và Graun, và ông mong sớm in tác phẩm của Graun cho các nhà soạn trẻ.
::scan kirnberger #297 | Hai ca sĩ và bass: ví dụ 1 hát chuỗi quãng 6, 3; ví dụ 2 tránh chuỗi nên tốt hơn (tr. 172)
- Hai bè concertato không nên cách quá xa nhau (flute hay violin với fagot hay cello). Hai nhạc cụ giống nhau mô phỏng nhau thì vô ích, vì nghe như lặp lại. Dùng chuyển vị của đối âm kép ở quãng 8 thì tốt hơn.
::scan kirnberger #298,#299,#300 | Hai violin mô phỏng nhau nghe như lặp; chuyển vị ở quãng 8 thì hơn (tr. 173)
- Tránh đặt quãng 8 hay quãng 5 của bass ở bè trên, trừ ở đầu, ở cuối, hay để đánh dấu chỗ ngắt. Nên đặt quãng 3 của bass ở bè trên. Bass không vượt bè trên, vì hợp âm ba sẽ nghe như 6/4.
::scan kirnberger #301 | Bass vượt bè trên: hợp âm cuối nghe như 6/4 (tr. 174)

## 9. Hai bè [^kirnberger-1774, tr. 174 – 176]
- Theo ông đây là loại khó nhất, chỉ làm tốt khi đã nắm vững bốn bè. Có hai loại: bè solo có Generalbaß đệm, và hai bè concertato không đệm. Loại sau khó nhất.
- Bè trên không đặt quãng 8 hay quãng 5, trừ ở chỗ kết, vì thiếu quãng 3 thì quãng 8, quãng 5 tạo cảm giác kết. Bè trên chỉ dùng quãng 3, 6, và quãng 4, 7 làm nốt treo. Quãng 9 dùng được nếu bè dưới không nằm chờ giải quyết mà lên quãng 3 (quãng 9 thành quãng 6) hay xuống quãng 3 (quãng 9 thành quãng 10).
::scan kirnberger #302 | Quãng 9 trong hai bè: bè dưới đi để quãng 9 thành quãng 6 hay quãng 10 (tr. 175)
- Ở chỗ kết, bè dưới không kết bằng bước V – I như bass. Nếu bè trên kết bằng quãng 5 của át thì bè dưới lấy quãng 3 của át. Nếu bè trên kết bằng dẫn âm thì bè dưới đi từ quãng 2 vào chủ, hoặc cũng có thể kết kiểu bass.
::scan kirnberger #303 | Các kiểu kết hai bè (tr. 175)
- Bicinia cho trumpet hay horn thường kết với bè dưới ở quãng 3 của chủ. Kết quãng 8 hay đồng âm thì tốt hơn, nhất là với nhạc cụ trầm.
- Viết cho hai flute hay hai nhạc cụ giống nhau khó đến mức ông viết: "tôi chỉ biết những bản duet flute của **Wilhelm Friedemann Bach**, con trưởng J. S. Bach, là mẫu hoàn hảo". Nhiều bản duet vẫn còn chỗ để thêm bè thứ ba. Xem [[wilhelm-friedemann-bach]].
- Khó hơn nữa là viết một giai điệu không có đệm mà hài hoà đến mức không thể thêm bè nào vào mà không lỗi. Ông dẫn **sáu sonata cho violin và sáu cho violoncello không đệm** của J. S. Bach.

## 10. Nhiều bè [^kirnberger-1774, tr. 176 – 189]
- Từ năm bè trở lên thì ít khó hơn: bè giữa không đòi sạch tối đa, và quãng 5, 8 ẩn hay đi ngược hướng được các bè khác che.
- Dùng cùng các hợp âm như bốn bè, chỉ nhân đôi thêm âm.
::scan kirnberger #304 | Năm bè: hợp âm ba nhân đôi quãng 8, rồi quãng 5, hiếm khi quãng 3 (tr. 176)
::scan kirnberger #305,#306 | Hợp âm 6 năm bè; kết trọn phải nhân đôi bass (tr. 177)
- Hợp âm 7 có quãng 8 thì không cần nhân đôi gì; bỏ quãng 8 thì nhân đôi quãng 5 hoặc quãng 3 (quãng 3 lớn hiếm khi, quãng 3 nhỏ dễ). **Quãng 7 không bao giờ nhân đôi**. Ở các thể đảo cũng không bao giờ nhân đôi quãng 7 của âm gốc. Với nốt treo quãng 9 và 4, nhân đôi quãng 5 hay quãng 8 của âm gốc; với quãng 9 thì ưu tiên quãng 5.
- Sáu bè thì nhân đôi cả quãng 8 lẫn quãng 5. Cần phân biệt hợp âm 2/4/6/7 với hợp âm 4/6/7/9: cái đầu nhân đôi thuận âm của quãng 5 của bass (âm gốc thật), cái sau nhân đôi thuận âm của chính bass. Cả hai chỉ gặp trên **Orgelpunkt**.
::scan kirnberger #307 | 2/4/6/7 và 4/6/7/9 trên bass đứng (tr. 178)
- Chú thích 72 định nghĩa Orgelpunkt: một kết trọn được kéo dài bằng trang trí giai điệu và hoà âm, thường ở cuối bản, đôi khi ở giữa. Bass giữ âm át của giọng sắp kết, còn bè trên đi qua nhiều hoà âm nối nhau bằng nối âm và nốt treo cho tới kết. Đôi khi nó đặt trên chính âm chủ sau kết cuối.
- Luật chung: chỉ nhân đôi thuận âm của **âm gốc thật**. Vì vậy phải luôn nhớ âm gốc thật và phân biệt quãng 2 với quãng 9. Chú thích 74: trên bass đứng, thuận âm của âm gốc thật lại nghịch với bass, nên có người tưởng nhầm rằng nhân đôi nghịch âm cũng được.
::scan kirnberger #308,#309 | Các tiến hành năm bè và cách nhân đôi theo âm gốc thật (tr. 179 – 180)
::scan kirnberger #310,#311,#312,#313 | Chorale năm bè (tr. 181 – 182)
::scan kirnberger #314,#315,#316,#317 | Chorale sáu bè (tr. 183 – 184)
- Ông bàn về chính chorale ấy (tr. 185): ở hợp âm đầu phần hai có thể lấy A mol thay E dur, nhưng khi đó bass cao hơn tenor một quãng 4 nên hợp âm ba thành 6/4, không mở đầu được. Nhưng vì luôn có violone hay organ 16 feet đi kèm nên âm nền vẫn nằm dưới tenor. Ông không đặt H ở bass vì như thế bass phải nhảy quãng 4 tăng lên E; đảo xuống thì bước ấy được sửa và dễ hát.
- Cantus firmus có thể ở bất kỳ bè nào. Đặt ở bass thì phải lo cho nó kết bằng những kết hợp với giọng chính.
::scan kirnberger #318,#319,#320,#321,#322,#323,#324 | Chorale năm bè khác (tr. 185 – 186)
::scan kirnberger #325,#326,#327,#328 | Các chorale nhiều bè còn lại (tr. 187 – 188)
`,
  },
  {
    slug: 'doi-am-hoa-my-kirnberger',
    title: 'Đối âm hoa mỹ: bước, nhịp, trang trí và chorale (Kirnberger, Abschnitt 11)',
    category: 'polyphony',
    also: ['harmony', 'rhythm'],
    aliases: ['verziehrter Contrapunkt', 'bunter Contrapunkt', 'đối âm hoa mỹ Kirnberger', 'Brechung', 'Durchgang Kirnberger', 'transitus regularis', 'transitus irregularis', 'contretems', 'aria là chorale', 'nhịp vũ khúc Kirnberger'],
    summary: 'Abschnitt 11 (tr. 189 – 247): giai điệu như dáng đi và bước múa; ô nhịp là số bước; đối âm hoa mỹ (trang trí bằng âm của hợp âm hoặc nốt lướt) và đối âm lệch nhịp (contretems); nhịp phải rõ; tempo đọc từ nốt nhanh nhất của từng vũ khúc; mô phỏng tự do; rải hợp âm như viết nhiều bè; nốt lướt đều và không đều; vì sao nên học Graun trước Bach; chorale của Công chúa Anna Amalia và ba cách đặt hoà âm của Bach và Graun; "mỗi aria là một chorale".',
    refs: [KIRNBERGER_SRC],
    body: `
## 1. Giai điệu như dáng đi [^kirnberger-1774, tr. 189 – 193]
- Giai điệu đơn giản (*schlecht, plan*), tức lối hát chorale, giống dáng đi thường với những bước đều. Giai điệu hoa mỹ giống dáng đi duyên dáng trong múa, mỗi bước đều có trang trí. Ông nói hiểu được so sánh này là rất quan trọng, vì từ đó thấy rõ nhất những tính chất cốt yếu của giai điệu hoa mỹ.
::scan kirnberger #330 | "Preis, Lob, Ehr, Ruhm, Dank, Kraft und Macht": mỗi nốt, mỗi âm tiết là một bước (tr. 189)
::scan kirnberger #331,#332,#333,#334 | Cùng bước đi ấy, nhanh gấp đôi rồi gấp bốn (tr. 190)
- Bước cuối giữ lâu hơn, "vì như khi đi, người ta không thể dừng đột ngột". Thời gian một bước ở giai điệu đầu bằng thời gian bốn bước ở giai điệu cuối, và khoảng ấy được gọi là một **ô nhịp** (*Takt*). Một ô có thể chứa một hay nhiều bước, nhưng khi tốc độ không đổi thì mọi ô có cùng số bước. Người ta còn gọi chính chuyển động ấy là "nhịp": nói 2/4 hay 4/4 là để chỉ mỗi ô có hai hay bốn bước. Chú thích 73: các loại nhịp và ảnh hưởng của chúng tới biểu cảm để dành cho Phần II. Xem [[so-chi-nhip]], [[truong-do]].
- Giai điệu trơn có mỗi âm là một bước, tức một phách chính. Giai điệu trang trí (*bunt*) có những âm không phải là bước: như khi chân còn nhấc, trước khi đặt xuống, người múa làm một động tác nhỏ sang bên. Mọi âm trang trí cộng với âm đặt chân không được chiếm quá một phách chính.
::scan kirnberger #335,#336 | Bước có trang trí; bè trên mỗi bước bốn âm, âm đầu là bước chân (tr. 191 – 192)
- Thuật ngữ cho lối này là *Contrapunctus per diminutionem* (giảm trường độ). Có thể gọi nó là "đối âm sặc sỡ" hay "giai điệu sặc sỡ" (*bunter Contrapunkt*).
- Một loại khác là âm vào lệch với phách. Thuật ngữ là "đi trước" và "chậm lại" (chú thích 74: *Anticipatio*, *Retardatio*).
::scan kirnberger #337,#338 | Hai bè trơn, rồi biến thể: bass vào trước nên hai bè không bao giờ cùng bước; người Pháp gọi là contretems (tr. 192 – 193)
- Ở biến thể này tính cách đổi hẳn, và hoà âm cũng đổi: bè trên giữ thêm một móc đơn trong khi bass đã sang âm mới, nên thuận và nghịch luân phiên nhau. Ông gọi lối này là **"giai điệu lệch"**, **"đối âm lệch"** (*ungleicher Contrapunkt*).

## 2. Ba trường hợp và một luật chung [^kirnberger-1774, tr. 194 – 197]
- Mỗi phách chính được coi là một bước trọn: đánh nhịp mỗi phách một cái, cái đầu mạnh nhất. Có loại nhịp mà chỉ phách đầu là bước đặt chân thật, các phách sau chỉ đặt nhẹ, như một *Pas* trong múa gồm nhiều bước nhẹ (chẳng hạn Pas của Menuet). Loại này chưa bàn ở đây.
- Giai điệu hoa mỹ có hai loại. Loại thứ nhất lấy âm trang trí từ hoà âm của nốt chính, gọi là **rải** (*Brechung*). Loại thứ hai có âm không thuộc hoà âm, gọi là **nốt lướt** (*durchgehende Töne*). Nốt lướt **đều** đến sau nốt chính; nốt lướt **không đều** rơi vào đầu phách và nốt chính đến sau; hai kiểu có thể xen nhau. Chú thích 75 ghi thuật ngữ: *transitus regularis*, *irregularis*, *mixtus*.
::scan kirnberger #339 | Trang trí bằng âm của hợp âm (rải) (tr. 195)
::scan kirnberger #340 | Nốt lướt đều (α), không đều (β), xen kẽ (γ) (tr. 196)
- **Luật chung: nhịp phải rõ.** Trang trí không được làm mờ nhịp; người nghe phải cảm dễ dàng một ô có 2, 4 hay 8 bước (nhịp chẵn), hay 3, 6 bước (nhịp lẻ). Một bè làm mờ thì bè khác làm rõ: trong 4/4, nếu một bè có nốt trắng hay nốt tròn thì bè khác có nốt đen. Rõ nhất là làm qua bass, và nhất là ở chỗ nối âm làm mờ bước.
::scan kirnberger #341 | Ô 1 – 2 bè trên làm rõ nhịp, ô 4 bass làm rõ, ô 3 cả hai (tr. 197)
- Bậc thầy đôi khi bỏ qua luật này có chủ ý, vì biểu cảm hay để gây cảm giác lạ.
::scan kirnberger #342,#343 | Graun, opera Cleopatra: "Guerrier forte non perdona…" (tr. 197)
::scan kirnberger #344,#345 | Händel, opera Tamerlano: hai lần, hai ô "co" vào nhau (tr. 198)
- Chú thích 76: hai ô co vào nhau vẫn được tính là hai ô trong đoạn; gặp cả trong ballet như Passepied, Loure. Chú thích 77: có bậc thầy cho các bè chuyển động khác nhau và ghi nhịp riêng cho mỗi bè. Người chơi mắc lỗi khi chia nốt trắng, nốt tròn trong 4/4 thành nốt đen bằng cách ấn vĩ hay thổi mạnh. Nhà soạn cũng phải lo đừng bắt người chơi nghỉ ở chỗ không thể nghỉ.
::scan kirnberger #346 | Nghịch âm chính yếu giải quyết ở bước sau (α), không ở cùng bước (β sai); hoặc giải quyết ở bass (γ) (tr. 199)
::scan kirnberger #347 | A không chơi được vì không thể ngừng ở nốt có *; B viết lại (chú thích 77, tr. 199)
- Khi bass nghỉ đúng chỗ lẽ ra có nốt bước, bè trên phải hợp với nốt bass trước hoặc sau. Không đặt hoà âm mới trên dấu lặng của bass, vì hoà âm ấy không có nền. Hợp âm nghịch thì được, nếu nó giải quyết ở nốt bass sau.
::scan kirnberger #348,#349,#350 | Hoà âm trên dấu lặng của bass: sai; nghịch âm giải quyết ở nốt sau thì được (tr. 200 – 201)
- Hoà âm mới trên dấu lặng của bass khiến ca sĩ mất nền để tính âm, tưởng bè mình sai, và sinh ra rối.
::scan kirnberger #351 | Sau 6/5 trên fis không giải quyết, ca sĩ khó hát hợp âm G (tr. 201)

## 3. Trang trí và tempo [^kirnberger-1774, tr. 201 – 204]
::scan kirnberger #352 | Nhiều âm trên một bước: một âm chính, còn lại là trang trí (tr. 201)
- Độ dài âm trang trí tuỳ tốc độ (bản chậm nhận trang trí nhỏ hơn) và tính cách (bản dịu dàng nhận nhiều "nét đẹp nhỏ" hơn bản anh hùng). Không có luật cho điều này: "nhà soạn có thiên tài và có thị hiếu cảm được mức độ và đích đến mà không cần luật". Các tính cách chính đều có trong giai điệu múa, nên ông khuyên lấy tác phẩm của bậc thầy loại này làm mẫu.

| Vũ khúc | Nhịp, tốc độ | Nốt nhanh nhất nên dùng |
|---|---|---|
| Bourrée, Gavotte | nhịp chẵn, nhanh | móc đơn |
| Ouverture, Entrée | cùng nhịp, chậm | móc kép, cả móc ba |
| Menuet | 3/4 vừa | móc đơn |
| Sarabande | 3/4 chậm hơn | móc kép |
| Polonaise | nhanh hơn Sarabande, chậm hơn Menuet một phần ba (8 ô Polonaise bằng 12 ô Menuet) | móc kép |
| Passepied | 3/8 | móc kép |
| Ballet đổi biến tấu mỗi 8 ô (Chaconne) | | đôi khi móc ba |

- Về Polonaise, ông dặn thêm: nếu viết để nhảy thì tránh lối thường thấy ở Đức là sau một móc đơn đặt hai móc kép. Từ nốt nhanh nhất của mỗi loại suy ra được tempo của nó. Xem [[minuet-va-trio]], [[passacaglia-va-chaconne]].
- Chú thích 78 khuyên người học biết cấu trúc mọi loại ballet, vì ở đó có mọi tính cách và nhịp điệu được giữ chính xác nhất. Không thạo những bản có tính cách như vậy thì không thể cho bản nào một tính cách xác định, mà ngay cả fugue cũng phải có tính cách. Ông viết: "Ai học fugue của J. Seb. Bach sẽ thấy mỗi fugue đều có tính cách được xác định chính xác".
- Trang trí không được tuỳ tiện mà phải theo tính cách của bản, với thị hiếu và cảm xúc. Chú thích 79 chê những ca sĩ đem trang trí mà bậc thầy viết cho một Adagio gắn vào bản khác, làm méo tính cách; cadenza cũng vậy. Nghệ sĩ hoà tấu đừng tưởng vài cadenza học thuộc là dùng được khắp nơi.
- Chỗ biểu cảm giống nhau thì trang trí và tiến hành cũng phải giống nhau. Giai điệu của người học dở, trang trí tuỳ tiện, ô này không giống ô nào, thì chỉ là "một chuỗi âm rối không nói được gì". Giữ sự giống nhau ấy chính là **mô phỏng** (*Imitatio*). Có mô phỏng nghiêm (trong fugue, để dành cho Phần II) và **mô phỏng tự do**, tức giống về tiến hành và trang trí, cần cả trong những bản không phải fugue.
::scan kirnberger #353 | Những tiến hành giống nhau (tr. 203)
::scan kirnberger #354 | Chorale hai bè, rồi Discant ở đối âm hoa mỹ: hình trang trí trên nốt bass đầu lặp lại ở quãng 4, 3, 5, 8 (tr. 204)

## 4. Rải hợp âm [^kirnberger-1774, tr. 205 – 213]
- Rải biến một bè thành nhiều bè. Vì vậy phải rải sao cho nếu các âm vang cùng lúc thì ta có một bè ba sạch.
::scan kirnberger #355 | A hai bè có rải nghe như B ba bè (tr. 205)
::scan kirnberger #356,#357 | Quãng 5 ngược hướng ở A không phải lỗi vì nghe như ở B; ba quãng 5 ở α được vì nghe như β (tr. 206)
::scan kirnberger #358,#359 | Quãng 8 được khi bè rải nghe như bốn bè; quãng 8 trên hợp âm 6 của H thì sai (tr. 206 – 207)
- Hai nốt rải trên một nốt có thể xếp c – e, e – c, hay đảo quãng 8. Mạnh nhất là đảo quãng: một bước nhảy quãng 7 thành bước quãng 2 đi xuống. Như vậy giai điệu đổi bất ngờ trên cùng một hoà âm, và giúp được ca sĩ không lên cao được.
::scan kirnberger #360,#361,#362,#363 | Các biến hoá của rải hai nốt (tr. 207 – 208)
- Ông nói rõ: bậc thầy đôi khi tự cho mình tự do, không phải vì không biết luật. Chỉ người đã tin được tai mình mới lệch luật.
::scan kirnberger #364,#365,#366 | Tự do của bậc thầy; quãng 5 liền cố ý trong nhạc nhanh, bass lên, bè trên xuống (tr. 208 – 209)
::scan kirnberger #367,#368,#369 | Rải ở bass, rải luân phiên, một bè đứng (tr. 210 – 211)
- Ba nốt rải trên một nốt thì xử lý như bốn bè, mọi nghịch âm giải quyết trong cùng "bè" như khi các âm vang cùng lúc.
::scan kirnberger #370 | Rải ba nốt: nghịch âm giải quyết trong cùng bè (tr. 211)
- Ông dẫn biến tấu thứ chín trên "Menuet nổi tiếng của Tartini giọng A dur", in trong *Vermischte Musicalien* do ông xuất bản. Chồng các âm rải lên nhau thì bè vẫn sạch, trừ một quãng 8 ở ô 8; quãng 8 ở bè giữa ô 7 thì không nghe ra. Ông kết luận: "Chỉ cấm những quãng 8 mà tai dễ nhận ra, vì người ta viết cho tai chứ không cho mắt."
::scan kirnberger #371,#372 | Ba nốt rải: 6 hoán vị, 18 khi đổi âm trên cùng, thêm 6 cho mỗi cách xếp thưa (tr. 212)
- Ông so sánh hoán vị với **anagram**: không phải hoán vị nào cũng thành một chữ có nghĩa. Nhưng tập hoán vị cho người học khả năng tìm biến hoá giai điệu mà không tốn sức; dùng được cái nào là do tai và thị hiếu.
::scan kirnberger #373 | β, γ nghe như quãng 8, không nhà soạn giỏi nào chấp nhận (tr. 212)
- Bốn nốt rải thì theo luật năm bè và rất khó giữ sạch. Ông viết: "có những tác phẩm của J. S. Bach rải bốn nốt mà bè vẫn sạch hoàn toàn".
::scan kirnberger #374 | Rải bốn nốt (tr. 213)

## 5. Nốt lướt [^kirnberger-1774, tr. 213 – 217]
::scan kirnberger #375 | α nghịch âm ở nửa sau bước; β sai trong 4/4 thường vì nghịch âm rơi vào bước sau, nhưng đúng ở alla breve (tr. 213)
::scan kirnberger #376,#377 | Nốt lướt lấp quãng 3, đi bậc hay nhảy (tr. 214)
::scan kirnberger #378,#379 | Không mở đầu bản bằng nốt lướt không đều; phải có trước một thuận âm của chủ (tr. 214)
- Lướt đều dễ nghe hơn, nhưng xen kẽ hai kiểu làm giai điệu hấp dẫn hơn; lúc đầu khó nắm, nghe nhiều thì thích. Phân biệt hai kiểu và tìm ra nốt chính đòi hiểu hoà âm thành thạo, mà không làm được thì không ký số bass được. Vì vậy cuối sách in một bản để tập (xem [[bass-nen-va-phu-luc-kirnberger]]).
::scan kirnberger #380,#381 | Bốn âm một bước: thuận và nghịch luân phiên; hai nghịch liền, ví dụ 1 – 2 tốt nhất, 3 chấp nhận được (tr. 215)
- Không đặt ba nghịch âm liền nhau.
::scan kirnberger #382,#383,#384 | Nhiều bè cùng lướt: hay nhất bằng quãng 3, 6 (a); không thì dễ khó hiểu (b) (tr. 216)
- Ông khuyên: "nên lấy Capellmeister Graun, người viết hoà âm dễ nghe nhất và chu đáo nhất cho giai điệu đẹp, làm mẫu, hơn là Händel hay J. S. Bach. Người sau dám nhiều nhất trong việc này, nên tác phẩm của ông đòi một lối trình diễn hoàn toàn riêng, khớp chính xác với lối viết của ông; không thì nhiều tác phẩm của ông khó nghe. Ai không hiểu hoà âm trọn vẹn thì đừng dám chơi các bản khó của ông; nhưng nếu trúng được lối trình diễn thật thì cả những fugue uyên bác nhất của ông cũng nghe đẹp."
::scan kirnberger #385 | Hoán vị với nghịch âm (tr. 217)

## 6. Giai điệu lệch nhịp [^kirnberger-1774, tr. 217 – 220]
- Chú thích 80: hai bè cùng đi bậc cách nhau quãng 3 thì ca sĩ dễ tự thêm lệch nhịp, miễn là không có flute hay violin chơi đồng âm với bè hát; nếu có thì ca sĩ sẽ bị cho là hát vội hay hát kéo. Ca sĩ muốn biến hoá thì phải nhìn tổng phổ.
- Luật: chỉ dùng lệch nhịp khi hai bè, nếu đi đều, hoàn toàn thuận với nhau.
::scan kirnberger #386,#387,#388,#389,#390 | a hai bè đều; b Discant chậm lại; c đi trước (tr. 218)
::scan kirnberger #391,#392,#393 | 1 thể đảo 1; 2 Discant đi trước khi đi lên: mỗi bước có quãng 7 nghe rõ mà không giải quyết, nên không được, và đi xuống thì nghe như quãng 5 liền; 3 đúng (tr. 219)
- Trường hợp 4 là các bè đi nhảy: được nếu qua thuận âm, nhưng phải tránh nghe như quãng 8, quãng 5. Trường hợp 5 là bè trên luân phiên quãng 3 và quãng 6: tốt. Trường hợp 6, quãng 4 đánh tự do ở phách 4, thì không tốt.

## 7. Chorale mẫu và chorale của Anna Amalia [^kirnberger-1774, tr. 220 – 247]
- Chorale đầu tiên chưa thật là đối âm hoa mỹ, nhưng hoà âm đa dạng hơn nhiều so với các chorale ở Abschnitt 10. Ông coi nó là "loại ở giữa". Các mẫu ở Abschnitt 10 toàn thuận âm để dùng trong nhà thờ khi cả cộng đoàn cùng hát, nên bass phải dễ hát như mọi bè. Mẫu ở đây có nhiều nghịch âm. Ông nhận xét: khi bass đã đúng thì bè trên dễ viết hơn loại toàn thuận, vì loại ấy rất khó tránh quãng 5, 8.
- **"Chorale đầu tiên này do Công chúa Amalia của Phổ sáng tác."** Chú thích 81: các chorale còn lại là của hai nhà soạn trẻ do Kirnberger dạy theo những bài học trong sách này.
- Cantus firmus của chorale ấy đã được **J. S. Bach** và **cố Capellmeister Graun** đặt hoà âm theo ba cách:
::scan kirnberger #394,#395,#396,#397,#398 | Cùng Cantus firmus, ba cách đặt hoà âm a, b, c (tr. 221 – 222)
  - Cách **a** hẳn đúng ý người sáng tác giai điệu: điệu thức **phrygisch**.
  - Cách **b** bắt đầu ở Unterdominante của phrygisch (hay ở aeolisch), kết ở Dominante.
  - Cách **c** ở điệu thức **ionisch**. Cách này có vẻ ít đúng ý người sáng tác, nhưng có lẽ được hai nhà soạn chọn vì ở nhiều nhà thờ cộng đoàn hát chính bè bass ấy. Khi đó organ nên giữ bass đó: nếu organ dừng ở E dur cuối câu đầu mà cả nhà thờ hát C dur thì "nghịch tai không chịu nổi".
- Chú thích 82: dạy cả cộng đoàn hát tốt mất nhiều thời gian và đòi tài của người chơi organ. Mục đích của organ khi đệm chorale cho cộng đoàn chỉ là giữ mọi người hát đúng giọng. Người chơi phải lo việc đó, đừng làm "trò khéo" thừa, trang trí giai điệu ở mỗi âm tiết đến mức khó nhận ra đang chơi bài nào, giọng nào. Xem [[choi-chorale-tren-organ]].
- Một giai điệu có thể nhận nhiều bass khác nhau, nên mang nhiều tính cách và dùng được cho những bài ca nội dung rất khác nhau (Phần II sẽ bàn kỹ hơn).
::scan kirnberger #399,#400 | Một giai điệu, nhiều bass: ví dụ từ opera Tamerlano của Händel (tr. 223)

### "Mỗi aria là một chorale" [^kirnberger-1774, tr. 223 – 226]
- Ông viết: "Vì lợi ích thật của người học, chúng tôi không thể không nhắc rằng luyện chorale thật chăm là việc rất có ích, thậm chí không thể thiếu; ai coi việc đó là thừa hay là 'kiểu nhà giáo' thì đang ôm một thành kiến rất có hại. Đó là nền tảng thật, không chỉ của viết sạch mà của biểu cảm đúng trong nhạc hát."
- Tiếp theo: "Mỗi aria về căn bản chỉ là một chorale được viết theo cách đọc lời đúng nhất, mỗi âm tiết một nốt, trang trí nhiều hay ít theo điều biểu cảm đòi." Cái đẹp thật của một aria nằm ở giai điệu đơn giản còn lại khi bỏ hết âm trang trí; nếu cái đó sai về đọc lời, tiến hành hay hoà âm thì không trang trí nào che hết được lỗi. Bỏ hết trang trí khỏi những aria đẹp nhất, cái còn lại luôn là một chorale được viết tốt, đọc lời đúng.
::scan kirnberger #401,#402 | Aria từ opera Tamerlano của Händel, "Benche mi sprezzi l'Idol ch'adoro", và giai điệu đơn giản bên dưới (tr. 224)
::scan kirnberger #403,#404 | Aria của Graun từ opera Silla, "Per più sublime oggetto" (tr. 225)
- Chú thích 83: trong aria có trang trí, nhất là Adagio, phải làm rõ hoà âm chính và giai điệu đơn giản. Vì vậy aria hay nhất là khi bè đệm chỉ có các âm chính của hoà âm, như "hầu hết các aria chậm của Hasse lừng danh". Lối này cho ca sĩ tự do trang trí, đi trước hay chậm lại. Điều đó không thể làm được nếu violin 1 hay 2 đã chơi phần trang trí của bè hát.
- Ông khuyên người viết aria nên tập chorale với giai điệu chính lần lượt ở các bè. Một aria có violin 1 chơi trên Discant một giai điệu khác hẳn bè hát thì được viết theo cùng luật như một chorale có giai điệu chính ở bè alto.
::scan kirnberger #405,#406 | Giai điệu chính chuyển sang bè khác (tr. 226)

Các trang 227 – 247 in các chorale mẫu của đối âm hoa mỹ, không có lời giải thích:
::scan kirnberger #407,#408,#409 | Chorale mẫu đối âm hoa mỹ (tr. 227)
::scan kirnberger #410,#411,#412 | Cantus firmus đặt ở các bè (tr. 228)
::scan kirnberger #413,#414,#415 | Chorale mẫu (tr. 229)
`,
  },
  {
    slug: 'bass-nen-va-phu-luc-kirnberger',
    title: 'Bass nền và Phụ lục: phân tích một bản đàn phím (Kirnberger)',
    category: 'harmony',
    also: ['analysis'],
    aliases: ['Grundbaß', 'Fundamentalbaß', 'bass nền', 'Kirnberger và Rameau', 'Zugabe Kirnberger', 'phân tích bass nền', 'hai hợp âm gốc'],
    summary: 'Phụ lục (Zugabe, tr. 248 – 250) và 6 tờ nhạc: một bản đàn phím 3/8 với ba dòng phân tích (bass nền gồm hợp âm ba và hợp âm 7, nghịch âm ngẫu nhiên, Generalbaß); luận điểm "chỉ có hai hợp âm gốc"; phê bình Rameau về "sixte ajoutée" và quyền tác giả của thuyết hợp âm gốc; cách tự phân tích một bản nhạc theo lối của Kirnberger.',
    refs: [KIRNBERGER_SRC],
    body: `
## 1. Mục đích của Phụ lục [^kirnberger-1774, tr. 248]
Ở phần nốt lướt đều và không đều ([[doi-am-hoa-my-kirnberger]]), Kirnberger đã nói đôi khi rất khó tìm ra nốt chính và khám phá "hoà âm thật như nhà soạn đã nghĩ". Để người học tập phán đoán đúng những chỗ khó, ông in một **bản đàn phím** (*Clavierstück*), và bên dưới hai khuông của bản nhạc thêm **ba dòng khoá Fa**:

| Dòng | Nội dung |
|---|---|
| Dưới cùng | cái mà nhà soạn Pháp gọi là **Fundamentalbaß**: hợp âm gốc thật, chỉ gồm hợp âm ba và hợp âm 7 |
| Giữa | các nghịch âm ngẫu nhiên, tức nốt treo |
| Trên | **Generalbaß**: nhà soạn đã dùng thể đảo nào của hợp âm ba hay hợp âm 7 ở mỗi hoà âm, kèm các nốt treo |

Sách không ghi tên tác giả của bản nhạc. Bản viết ở nhịp 3/8, hoá biểu một dấu thăng, và được in trên sáu tờ đánh số I – VI ở cuối sách.
::scan kirnberger #483 | Tờ I: hai khuông của bản nhạc (trên) và ba dòng phân tích bên dưới: Generalbaß, nốt treo, bass nền
::scan kirnberger #484 | Tờ I (tiếp)
::scan kirnberger #485,#486 | Tờ II
::scan kirnberger #487,#488 | Tờ III
::scan kirnberger #489,#490 | Tờ IV
::scan kirnberger #491,#492 | Tờ V
::scan kirnberger #493 | Tờ VI

## 2. "Chỉ có hai hợp âm gốc" [^kirnberger-1774, tr. 248]
Ông khuyên: sau khi tập trên bản này, hãy phân tích tác phẩm của các bậc thầy lớn theo cùng cách. Làm vậy sẽ giải được cả những chỗ hoà âm khó nhất, và sẽ thấy rằng những hoà âm mà người ta tưởng kỳ quặc, chồng chất, "thực ra chỉ là hợp âm ba hay hợp âm 7. Đó là hai hợp âm gốc thật duy nhất; mọi hợp âm khác sinh ra từ chúng qua thể đảo và nốt treo, như toàn bộ cuốn sách này đã chỉ ra nhiều lần."

## 3. Về Rameau [^kirnberger-1774, tr. 248 – 249]
- Nhiều người bị các tác giả Pháp thuyết phục rằng học thuyết giản dị này là nhờ **Rameau**, người mà ở Pháp người ta muốn tôn là "người thầy hoà âm thấu đáo đầu tiên". Kirnberger viết: "không gì chắc chắn hơn" việc các nhà soạn nhạc Đức xưa đã biết thuyết hợp âm gốc và sự đa dạng sinh ra từ thể đảo **từ lâu trước khi Rameau viết**, và biết nó tốt hơn, thấu đáo hơn ông.
- Theo Kirnberger, chính Rameau chưa nắm học thuyết về sự giản dị của hoà âm ở dạng thuần nhất của nó, vì đôi khi ông coi nốt lướt là âm nền. Chẳng hạn, Rameau dựng *accord de la sixte ajoutée* thành một hợp âm gốc. Trong ví dụ Kirnberger đưa ra, Rameau coi phách 2 là một hoà âm gốc với quãng 6 là nghịch âm chính yếu, trong khi quãng 6 ấy chỉ là nốt lướt.
::scan kirnberger #480 | Kết của Rameau với quãng 6 coi như nghịch âm chính yếu; rồi nửa kết của người Đức và người Ý với quãng 6 và quãng 4 tăng lướt (tr. 249)
- Nhà soạn Đức và Ý làm nửa kết cũng với quãng 6 lướt, và còn cho cả quãng 4 tăng lướt qua (dẫn âm của chủ sau), khiến kết "đậm vị" hơn. Theo ông, điều này cho thấy rõ cả hai âm ấy chỉ là nốt lướt. Ông viết thêm rằng "không người sành hoà âm thật sự nào" biện hộ được một đoạn của Rameau mà ông dẫn.
::scan kirnberger #481 | Đoạn của Rameau mà Kirnberger cho là không biện hộ được (tr. 249)
- Chỗ này là quan điểm của Kirnberger. Bối cảnh tranh luận về Rameau: [[tranh-luan-rameau-rousseau]] và [[hoa-am-truong-phai-phuong-tay]].

## 4. Một chỗ khó trong bản nhạc [^kirnberger-1774, tr. 249 – 250]
Ở tờ VI, ô 3, móc thứ ba: lẽ ra bass ghi A (âm chính) chứ không phải H. H là một nốt lướt không đều, còn dis là nghịch âm thứ hai. Ông đặt H làm hợp âm gốc ở dòng dưới cùng để giữ được phần chuẩn bị cho hợp âm nghịch theo sau. Ở Discant, dis thật ra là nốt lướt hay nốt trễ sau e (quãng 5 của bass A).
::scan kirnberger #482 | Chỗ ấy viết lại như cách hiểu đúng: H ở bass là nốt lướt không đều, dis là nốt lướt đều (tr. 250)

## 5. Tự làm
1. Chép bass nền dưới một bản nhạc: mỗi hoà âm ghi một âm gốc, chỉ dùng hợp âm ba và hợp âm 7.
2. Ở dòng giữa, ghi các nốt treo (quãng 4, quãng 9 và các dạng đảo của chúng).
3. Ở dòng trên, ghi số của thể đảo nhà soạn đã chọn.
4. Với mỗi âm lạ, hỏi xem đó là nốt lướt đều hay không đều (Abschnitt 11), nốt treo, hay quãng 7 chính yếu (Abschnitt 4).
5. So kết quả với cách Kirnberger tự sửa ở tờ VI.

So sánh với cách phân tích bậc hiện đại: [[bass-so]], [[partimento]].
`,
  },
]
