import type { Article } from '../wiki'

/**
 * Hệ thống Kirnberger: đọc thẳng từ *Die Kunst des reinen Satzes in der Musik*, Phần I (bản Berlin & Königsberg 1774,
 * bản quét Internet Archive). Một hệ riêng trong mục hoà âm, không trộn với hoà âm Nga – Xô viết hay Albrechtsberger.
 * Luật ghi theo sách, có số trang bản in; ví dụ nhạc là ảnh cắt từ bản quét (`::scan kirnberger #n`).
 */
export const KIRNBERGER_SRC: [string, string] = ['J. Ph. Kirnberger, Die Kunst des reinen Satzes in der Musik, Phần I (Berlin & Königsberg: Decker & Hartung, 1774) — bản quét Internet Archive', 'https://archive.org/details/diekunstdesreine00kirn']
const NDB: [string, string] = ['Deutsche Biographie — Kirnberger, Johann Philipp', 'https://www.deutsche-biographie.de/118777238.html']
const WIKI: [string, string] = ['Wikipedia — Johann Kirnberger', 'https://en.wikipedia.org/wiki/Johann_Kirnberger']
const MAINZ: [string, string] = ['Mainz — các bài nghiên cứu về lý thuyết của Kirnberger (Gutenberg Open Science)', 'https://openscience.ub.uni-mainz.de/bitstream/20.500.12030/8761/1/johann_philipp_kirnbergers_th-20230428092614943.pdf']

export const kirnbergerA: Article[] = [
  {
    slug: 'he-thong-kirnberger',
    title: 'Hệ thống Kirnberger: nghệ thuật viết sạch trong âm nhạc',
    category: 'harmony',
    also: ['polyphony', 'musicology'],
    aliases: ['hệ thống Kirnberger', 'Die Kunst des reinen Satzes', 'Kunst des reinen Satzes', 'The Art of Strict Musical Composition', 'Kirnberger 1774', 'Kirnberger 1771', 'lộ trình Kirnberger', 'reiner Satz', 'Kirnberger Phần II'],
    summary: 'Trang mở đầu của loạt bài đọc thẳng từ Phần I *Die Kunst des reinen Satzes in der Musik* của Johann Philipp Kirnberger (bản 1774): cuốn sách và người viết, lời đề tặng Công chúa Anna Amalia, lời tựa về "sự tinh khiết cao nhất", sáu điểm của nghệ thuật soạn nhạc, mười một Abschnitt và Phụ lục, các thuật ngữ then chốt (nghịch âm chính yếu và ngẫu nhiên, lối viết nghiêm và lối viết tự do, bass nền), quan hệ với J. S. Bach và với Rameau, cùng lộ trình đọc trong thư viện.',
    refs: [KIRNBERGER_SRC, NDB, WIKI, MAINZ],
    body: `
## Cuốn sách
- **Tên đầy đủ**: *Die Kunst des reinen Satzes in der Musik, aus sicheren Grundsätzen hergeleitet und mit deutlichen Beyspielen erläutert*, nghĩa là "nghệ thuật viết sạch trong âm nhạc, rút từ những nguyên lý chắc chắn và giải thích bằng những ví dụ rõ ràng".
- **Tác giả**: **Johann Philipp Kirnberger**. Trang tên sách ghi ông là "nhạc công cung đình của Công chúa Amalia nước Phổ".
- **Bản dùng ở đây**: Phần I, Berlin và Königsberg, nhà in G. J. Decker và G. L. Hartung, **1774** (bản quét Internet Archive từ thư viện Đại học North Carolina). Phần I in lần đầu ở Berlin năm **1771**; bản 1774 là lần in Berlin – Königsberg. **Phần II** ra thành ba tập (Abtheilung) từ **1776** đến **1779**. Ngày tháng theo thư mục trong các nghiên cứu ở Mainz và Wikipedia; hai nguồn này không ghi giống nhau về Phần I.
- Trang tên sách có hình khắc một **canon bốn bè trên một bè trầm** viết trên phiến đá, kèm bốn con số.
- Sách dày 250 trang in, cộng 6 bảng gấp, 6 tờ nhạc phụ lục và 5 trang Errata. Toàn bộ thí dụ nhạc trong loạt bài này là ảnh cắt từ bản quét. Sách đã thuộc phạm vi công cộng.
- **Bản dịch tiếng Anh**: *The Art of Strict Musical Composition* của David Beach và Jürgen Thym (Yale University Press, 1982). Bản dịch này vẫn còn bản quyền nên loạt bài không dùng đến; mọi câu trích là người biên soạn dịch thẳng từ bản Đức.

## Người viết
- Sinh năm **1721** ở Saalfeld (Thüringen), mất tháng 7/**1783** ở Berlin. Từ năm **1758** là thầy dạy sáng tác, nhạc trưởng và cố vấn âm nhạc của **Công chúa Anna Amalia**, em gái vua Friedrich II (theo Deutsche Biographie).
- Deutsche Biographie ghi ông ở Leipzig từ **1739 đến 1741** và học với [[johann-sebastian-bach|J. S. Bach]]. Hồ sơ của Lưu trữ quốc gia Thüringen thận trọng hơn: việc ông học Bach ở Leipzig không có tư liệu chứng minh và còn tranh cãi. Trong chính cuốn sách này ông nhắc Bach rất nhiều lần, như một mẫu mực (xem bên dưới). Bối cảnh: [[bach-day-hoc-tro]].
- Ông còn biên tập tuyển tập chorale của Bach (cùng [[carl-philipp-emanuel-bach|C. P. E. Bach]], nhà Breitkopf, 1784 – 1787). Trong sách này, ở chú thích 67 trang 157, ông đã báo trước rằng sẽ sớm in "một tuyển tập một trăm chorale" của Bach.

## Lời đề tặng và lời tựa
- **Đề tặng Công chúa Anna Amalia**. Kirnberger viết rằng chất liệu cuốn sách là nhờ bà: để đáp ứng sự "thấu đáo" của bà, ông buộc phải nghĩ về mọi điều thuộc nghệ thuật soạn nhạc "sắc hơn và thấu đáo hơn" trước đây. Cũng nhờ khoản bổng lộc bà ban, ông mới có thời gian rảnh để in sách.
- **Lời tựa** nói ông làm hai việc song song. Một là tìm "những nguyên lý thật" làm nền cho luật hoà âm. Hai là nghe và học thật kỹ tác phẩm của "những nhà hoà âm lớn nhất". Sách lớn dần từ những ghi chép đó.
- Mục tiêu của sách là **"sự tinh khiết cao nhất"** (*die höchste Reinigkeit*), vì ông thấy những thiên tài lớn nhất đều cẩn thận tìm nó. Ông biết sẽ có người chê luật quá nghiêm, nhưng "kinh nghiệm lâu năm" cho ông thấy người mới học quen với sự tinh khiết nghiêm nhất thì sau này tự gỡ được những chỗ khó mà người học lỏng hơn mắc kẹt mãi.
- Một lỗi hoà âm, dù tai chưa luyện không nhận ra, vẫn làm hỏng một ý nhạc hay đối với người có tai tinh. Các bậc thầy đôi khi lệch luật mà vẫn hay, chỉ vì cái nghiêm nhất đã thành thói quen của họ. Vì vậy người thầy không nên cho học trò mọi chỗ lệch có cân nhắc của bậc thầy, kẻo học trò sinh ra "một thứ nghịch tai man rợ". Ông viết: "Với người mới học thì không thể đòi sự tinh khiết quá mức được."
- Ông hứa viết một **phần hai** về "giai điệu đẹp, dễ nghe và mạnh về biểu cảm" [^kirnberger-1774, Lời tựa].

## Sáu điểm của nghệ thuật soạn nhạc
Lời mở đầu (*Vorerinnerung*) cho rằng nghệ thuật soạn nhạc, chừng nào còn tuân theo luật nhất định, gồm sáu điểm. Sách sẽ đi theo đúng thứ tự này [^kirnberger-1774, tr. 1 – 2]:
1. Biết mọi âm dùng được trong âm nhạc, tức âm giai và các giọng sinh ra từ đó.
2. Biết mọi quãng có trong mỗi giọng.
3. Biết mọi hợp âm có trong giọng đó.
4. Biết ghép các hợp âm thành một **câu hoà âm** (*harmonische Periode*), rồi ghép các câu thành hoà âm của cả bản nhạc.
5. Biết viết một giai điệu một bè trôi chảy rồi thêm vào một, hai hay nhiều bè, và biết thêm bè cho một bè trầm cho sẵn.
6. Biết cho giai điệu chuyển động và nhịp điệu hợp với tính cách của bản.

Kirnberger cũng nói sách không chỉ nêu luật mà còn chỉ ra **lý do** khiến luật là cần thiết. Vì vậy có chỗ sách xét kỹ cả những điều ai cũng biết. Chỉ người "dừng lại ở cảm giác mơ hồ về bản chất sự vật" mới thấy việc đó thừa.

## Mười một Abschnitt
| Abschnitt | Nội dung | Trang | Bài trong thư viện |
|---|---|---|---|
| 1 | Âm giai và chỉnh âm | 2 – 14 | [[thang-am-va-chinh-am-kirnberger]] |
| 2 | Quãng, thuận và nghịch | 14 – 25 | [[quang-va-thuan-nghich-kirnberger]] |
| 3 | Hợp âm: thuận, nghịch chính yếu, nghịch ngẫu nhiên | 26 – 33 | [[hop-am-va-nghich-am-kirnberger]] |
| 4 | Nhận xét về từng hợp âm: hợp âm ba, hợp âm 6, hợp âm 6/4 | 34 – 59 | [[hop-am-ba-va-hop-am-sau-kirnberger]] |
| 4 (tiếp) | Hợp âm 7 và các thể đảo, nốt treo | 60 – 80 | [[hop-am-bay-va-not-treo-kirnberger]] |
| 5 | Xử lý tự do nghịch âm trong lối viết nhẹ | 80 – 90 | [[loi-viet-tu-do-kirnberger]] |
| 6 | Câu hoà âm và kết | 91 – 102 | [[cau-va-ket-kirnberger]] |
| 7 | Chuyển giọng sang giọng gần | 103 – 120 | [[chuyen-giong-kirnberger]] |
| 8 | Chuyển giọng xa, chuyển đột ngột, enharmonic | 121 – 133 | [[chuyen-giong-xa-kirnberger]] |
| 9 | Tiến hành giai điệu hợp và trái hoà âm | 134 – 141 | [[giai-dieu-va-nghich-cheo-kirnberger]] |
| 10 | Đối âm đơn từ hai bè trở lên | 141 – 189 | [[doi-am-don-kirnberger]] |
| 11 | Đối âm hoa mỹ | 189 – 247 | [[doi-am-hoa-my-kirnberger]] |
| Phụ lục | Một bản đàn phím phân tích bằng bass nền | 248 – 250 | [[bass-nen-va-phu-luc-kirnberger]] |

## Thuật ngữ then chốt
| Bản Đức 1774 | Nghĩa trong loạt bài |
|---|---|
| *reiner Satz* | lối viết sạch: không 5, 8 liền, nghịch âm đúng luật, không bước khó hát |
| *Ton*, *Tonart* | giọng (âm chủ); *harte / große Tonart* = giọng trưởng, *weiche / kleine* = giọng thứ |
| *Verwechslung* | thể đảo (đảo hợp âm); *Umkehrung* là đảo quãng |
| *wesentliche Dißonanz* | nghịch âm **chính yếu**: quãng 7 thêm vào hợp âm ba, không bỏ được |
| *zufällige Dißonanz*, *Vorhalt* | nghịch âm **ngẫu nhiên** hay nốt treo: đứng thay một thuận âm, bỏ đi được |
| *Vorbereitung*, *Auflösung* | chuẩn bị và giải quyết nghịch âm |
| *strenge* / *freye, leichtere Schreibart* | lối viết nghiêm (nhạc nhà thờ) và lối viết tự do, nhẹ ("galant") |
| *Grundbaß*, *Fundamentalbaß* | bass nền: dòng ghi âm gốc thật của mỗi hợp âm |
| *Periode*, *Abschnitt*, *Einschnitt* | câu, đoạn, tiết nhỏ, ví như dấu chấm, chấm phẩy, phẩy trong văn |
| *Ausweichung* | chuyển giọng ("tránh sang" một giọng khác) |
| *Semitonium modi*, *Subsemitonium* | dẫn âm: nửa cung dưới âm chủ |
| *schlechter / verziehrter Contrapunkt* | đối âm đơn giản (nốt đối nốt) và đối âm hoa mỹ |

## Những ý xuyên suốt
- **Chỉ có hai hợp âm gốc**: hợp âm ba và hợp âm 7. Mọi hợp âm khác sinh ra từ thể đảo của chúng và từ nốt treo. Phụ lục (tr. 248) nói thẳng điều này, và cả cuốn sách được viết để chứng minh nó.
- **Thuận âm đo bằng tỉ lệ**, không đo bằng số dòng kẻ trên khuông. Kirnberger chế giễu việc dựng hợp âm bằng cách đếm bậc trên khuông nhạc (tr. 39).
- **Hai loại nghịch âm**: loại ngẫu nhiên là nốt treo, sinh ra từ việc giữ lại một âm của hợp âm trước; loại chính yếu là quãng 7 xác định giọng. Hai loại được xử lý khác nhau ở mọi chỗ trong sách, từ nhân đôi, giải quyết cho tới lối viết tự do.
- **Thuận âm 6/4** là thể đảo 2 thật sự, khác với 6/4 do hai nốt treo tạo thành (tr. 50 – 55). Ông viết: "đây là nguyên lý thật, điều mà người ta đã tranh cãi rất nhiều".
- **Hoà âm như ngôn ngữ**: hợp âm là từ, câu hoà âm là câu nói, kết là dấu câu (Abschnitt 6).
- **Giai điệu như dáng đi**: giai điệu đơn giản là bước đi đều, giai điệu hoa mỹ là bước múa có trang trí, và ô nhịp chứa một số bước nhất định (Abschnitt 11).
- **Bắt đầu đối âm bằng bốn bè**, không bằng hai bè như [[doi-am-5-loai|Fux]], vì hoà âm đầy đủ là bốn bè (tr. 142).

## Người được nhắc như mẫu mực
- **J. S. Bach**: "có lẽ đã vượt mọi nhà soạn nhạc trên đời" ở chỗ cho mỗi bè một giai điệu riêng mà cả bốn bè vẫn cùng một tính cách (tr. 157). Sách nhắc ông có "thính giác tinh tế" (tr. 152), nhắc fugue nào của ông cũng có tính cách xác định (tr. 203), nhắc các sonata violin và cello không đệm (tr. 176), và lấy hai ví dụ chuyển giọng enharmonic từ *Clavierübung* của ông (tr. 132).
- **Graun** được khen là người viết hoà âm "dễ nghe nhất và chu đáo nhất" cho giai điệu đẹp (tr. 216). **Händel**, **Hasse**, **W. F. Bach** (tác giả các bản duet flute mẫu mực), Froberger và Tartini cũng được nhắc.
- **Rameau** bị phê bình: theo Kirnberger, người Đức đã biết thuyết hợp âm gốc từ trước ông, và chính Rameau coi nốt lướt là âm gốc khi dựng "hợp âm 6 thêm" (tr. 248 – 249). Xem [[bass-nen-va-phu-luc-kirnberger]] và [[tranh-luan-rameau-rousseau]].

## Lộ trình đọc
1. Abschnitt 1 – 3 là nền: âm giai, quãng, hợp âm. Nên đọc kỹ cả bốn bảng gấp hợp âm (Abschnitt 3).
2. Abschnitt 4 – 5 là phần hoà âm thực hành: luật nhân đôi, chuẩn bị và giải quyết. Hãy chơi các thí dụ trên đàn.
3. Abschnitt 6 – 8 bàn về câu, kết và chuyển giọng, kèm các bảng chuyển giọng.
4. Abschnitt 9 – 11 bàn về giai điệu và đối âm. Viết các chorale bốn bè như sách dặn, rồi mới viết đối âm hoa mỹ.
5. Sau cùng đọc Phụ lục: phân tích một bản nhạc bằng bass nền, rồi làm như vậy với tác phẩm của các bậc thầy.
6. **Phần II** (ba tập, 1776 – 1779) đọc theo cùng lối, ví dụ cắt từ bản quét riêng:
   - Tập 1: [[dat-bass-cho-giai-dieu-kirnberger]] (bốn cách đặt bass, 26 bass cho một chorale), [[dieu-thuc-va-giong-kirnberger]] (điệu thức nhà thờ, ba lớp giọng), [[giai-dieu-troi-chay-kirnberger]] (bước giai điệu, tính cách các quãng), [[chuyen-dong-va-loai-nhip-kirnberger]] và [[nhip-dieu-va-cau-doan-kirnberger]] (chuyển động, loại nhịp, câu và đoạn).
   - Tập 2: [[doi-am-kep-quang-tam-kirnberger]], [[doi-am-kep-quang-muoi-va-muoi-hai-kirnberger]], [[canon-va-nghe-thuat-doi-am-kirnberger]].
   - Tập 3: [[phan-ket-va-mau-nhac-kirnberger]] (luật năm bè của Bach, phê bình Rameau, Musikalisches Opfer, thư của Scarlatti), [[chinh-am-va-tranh-luan-marpurg-kirnberger]].
   - Ba tập này dừng ở đối âm kép: phần về fuga, hình thức và tính cách vũ khúc mà Kirnberger hứa ở lời tựa không có trong sách.

Đây là một hệ riêng. Các bài trong loạt không trộn với [[hoa-am-truong-phai-nga-xo-viet|hoà âm Nga – Xô viết]] hay [[he-thong-albrechtsberger|Albrechtsberger]] mà chỉ có liên kết để đối chiếu. Vị trí của Kirnberger trong lịch sử lý thuyết: [[hoa-am-truong-phai-phuong-tay]].

::scan kirnberger #1,#2 | Thí dụ đầu tiên của sách (tr. 6): chia quãng 8 theo lối điều hoà và theo lối số học
`,
  },
  {
    slug: 'thang-am-va-chinh-am-kirnberger',
    title: 'Âm giai và chỉnh âm (Kirnberger, Abschnitt 1)',
    category: 'harmony',
    also: ['musicology'],
    aliases: ['chỉnh âm Kirnberger', 'Kirnberger II', 'temperament Kirnberger', 'Von der Tonleiter und der Temperatur', 'âm giai Kirnberger', 'semitonium modi'],
    summary: 'Abschnitt 1 (tr. 2 – 14): bảy âm của organ xưa và tên các quãng; âm giai diatonic theo chiều dài dây; cách người xưa chia quãng theo lối điều hoà và lối số học; vì sao thêm Cis, Dis, Fis, Gis (dẫn âm); lý do Kirnberger phản đối chỉnh âm bình quân; và chỉnh âm của chính ông (chỉ A cao lên nửa comma) cùng cách chỉnh bằng quãng 5 thuần.',
    refs: [KIRNBERGER_SRC],
    body: `
Bài này đọc Abschnitt đầu tiên, *Von der Tonleiter und der Temperatur derselben*, tức "về âm giai và cách chỉnh nó". Đây là nơi Kirnberger đưa ra chỉnh âm của riêng mình, ngày nay quen gọi là **Kirnberger II**. Bảng so sánh các hệ chỉnh âm: [[cac-he-thong-chinh-am]].

## 1. Bảy âm xưa và tên quãng [^kirnberger-1774, tr. 2 – 3]
- Organ thời trước chỉ có các âm C D E F G A H. Âm H khi ấy được viết là B.
- Hai âm C và c hoà vào nhau đến mức gần như chỉ nghe thấy một âm, nên người ta gọi chúng cùng một tên. Chúng ứng với dây có chiều dài 1 và ½. Vì giữa C và c chỉ có sáu âm, âm thứ tám luôn lặp lại âm gốc, nên khoảng ấy mang tên **quãng 8** (*Octave*).
- Tên các quãng còn lại đặt theo thứ tự dây: quãng 2 là "âm thứ hai", và cứ thế tiếp. Xưa còn có quãng 10, quãng 12; nay chỉ tính trong một quãng 8. Chú thích 3 lưu ý: quãng 9 vẫn giữ tên riêng khi được xử lý khác quãng 2; trong đối âm cũng phải giữ các tên quãng 10, quãng 12, vì đối âm ở quãng 10 khác hẳn đối âm ở quãng 3.
- Người xưa lần lượt lấy mỗi âm làm âm gốc. Khi đổi âm gốc thì các quãng đổi cỡ, giai điệu mang tính cách khác. Đó là nguồn gốc các **điệu thức của người xưa** (xem [[dieu-thuc]]).

## 2. Âm giai diatonic theo chiều dài dây [^kirnberger-1774, tr. 4 – 8]
Lấy chiều dài dây C là 1, người xưa có các tỉ lệ sau:

| Âm | C | D | E | F | G | A | H | c |
|---|---|---|---|---|---|---|---|---|
| Chiều dài | 1 | 8/9 | 4/5 | 3/4 | 2/3 | 3/5 | 8/15 | 1/2 |

- Trên C, các quãng 3, 6 và 7 đều lớn. Từ đó có tên **giọng lớn hay giọng cứng** (*große, harte Tonart*). Trên A các quãng ấy nhỏ, nên gọi là **giọng nhỏ hay giọng mềm** (*kleine, weiche Tonart*).
- **Guido d'Arezzo** (thế kỷ XI) dùng hệ Pythagore: mọi cung đều là 8:9, nửa cung là 243:256. Một số người cho rằng hệ hiện nay do **Zarlino** (thế kỷ XVI) hoàn chỉnh. Xem [[hexachord-va-ban-tay-guido]].
- **Chia điều hoà và chia số học** (chú thích 6). Với quãng 8 là 12 : 6, chia điều hoà cho âm mới 8, tức quãng 5 ở dưới và quãng 4 ở trên; chia số học cho âm mới 9, tức quãng 4 ở dưới và quãng 5 ở trên. Chia điều hoà quãng 8 được quãng 5 và quãng 4. Chia quãng 5 được quãng 3 lớn và quãng 3 nhỏ. Chia quãng 3 lớn được **cung lớn 8/9** và **cung nhỏ 9/10**. Phần còn lại là **nửa cung 15/16**.
::scan kirnberger #1,#2 | Chia quãng 8 theo lối điều hoà (trên) và lối số học (dưới) (tr. 6)
- Vậy âm giai có ba loại bậc: cung lớn (C–D, F–G, A–H), cung nhỏ (D–E, G–A) và nửa cung (E–F, H–c).
- Hệ này có hai chỗ khó. H không có quãng 5 đúng, vì H–F là "quãng 5 sai". F không có quãng 4 đúng, vì F–H gồm ba cung (**tritonus**), "nghe rất khó chịu và ca sĩ khó hát trúng". Người xưa sửa bằng cách chèn thêm âm B (Bes) giữa A và H.

## 3. Dẫn âm và nguồn gốc mười hai âm [^kirnberger-1774, tr. 8 – 10]
- Hát âm giai C từ dưới lên, đến H thì ta thấy nó "báo trước" âm c và gợi khao khát đi tới đó. Từ F lên e cũng vậy. Còn từ D lên c thì âm c chẳng khiến ta thiếu gì.
- Người xưa (chú thích 8: ở đây là các nhà soạn nhạc thế kỷ XVI – XVII) gọi âm ấy là **semitonium modi**. Họ muốn mọi âm gốc đều có nó, nên chèn thêm **Cis, Dis, Fis, Gis**. Đó là nguồn gốc âm giai mười hai âm.
- Chú thích 9: kết bè trên từ dẫn âm vào chủ âm hoàn hảo hơn nhiều so với kết từ quãng 3 nhỏ của át vào chủ âm, kiểu kết mà người xưa phải chịu trong giọng thứ.
- Các âm mới cao thấp một chút vẫn không mất sức dẫn. Nhờ thế chúng làm được nhiều việc cùng lúc. Fis, chẳng hạn, vừa dẫn vào G, vừa là quãng 5 thuần của H, vừa là quãng 3 lớn thuần của D. Từ đó dẫn tới **hai mươi bốn giọng**.

## 4. Phản đối chỉnh âm bình quân [^kirnberger-1774, tr. 10 – 11]
- Ở hệ diatonic cũ, chỉ C và F có đủ quãng 5 và quãng 3 lớn thuần. A và E có quãng 5 thuần nhưng chỉ có quãng 3 nhỏ. D thiếu cả quãng 5 thuần lẫn quãng 3 thuần. H không có quãng 5. Vì vậy mới cần **chỉnh âm** (*temperiren*): chấp nhận quãng hơi lệch để quãng nào cũng dùng được. Mỗi thợ đàn chỉnh một kiểu.
- **Chỉnh âm bình quân** (*gleichschwebende Temperatur*) chia quãng 8 thành mười hai phần bằng nhau. Kirnberger đưa ra hai lý do chống lại nó:
  1. Không chỉnh được bằng tai mà phải dùng monochord, vì tai chỉ chỉnh chính xác được các quãng thuận.
  2. Nó xoá mất sự đa dạng của các giọng: mọi giọng trưởng như nhau, mọi giọng thứ như nhau. Như vậy hai mươi bốn giọng "không được gì mà mất rất nhiều", vì âm giai diatonic xưa còn cho những giọng có tính cách khác hẳn nhau.
- Theo ông, chỉnh âm tốt phải dễ chỉnh, không hại sự đa dạng của các giọng, và cho các quãng gần với quãng mà giai điệu hát thuần tự nhiên tạo ra.

## 5. Quãng lớn quan trọng hơn quãng nhỏ [^kirnberger-1774, tr. 11 – 13]
::scan kirnberger #3 | Hai bè chỉ nhảy quãng 4, 5 thuần: tới nốt cuối, b – d là quãng 3 lớn hơn quãng 3 thuần một comma (tr. 11)
- Ca sĩ hát quãng 4, quãng 5 chỉ có thể hát thuần. Vì vậy, sau một chuỗi bước như trên, quãng 3 b–d thành 64/81 thay vì 4/5. Quãng 3 ấy vẫn không bỏ, vì quãng 5 và 4 thuần quan trọng hơn quãng 3 thuần, và cũng không thể hát temper các quãng 4, 5 để quãng 3 thành thuần.
::scan kirnberger #4 | Tiến hành khác: các quãng thuần cho quãng 3 khi lớn khi nhỏ (tr. 12)
- Quãng 8 không chịu lệch chút nào, vì tỉ lệ 1 : 2 quá dễ so nên tai nhận ra ngay. Quãng 5 chịu được lệch một ít, quãng 3 chịu được nhiều hơn. Theo lời ông, "tai của các bậc thầy lớn nhất" đồng ý rằng quãng 5 thấp đi tối đa **½ comma** vẫn dùng được; quãng 3 lớn cao lên, quãng 3 nhỏ thấp đi tối đa **một comma**.

## 6. Chỉnh âm của Kirnberger [^kirnberger-1774, tr. 13 – 14]
Chiều dài dây theo bản in:

| C | Cis | D | Dis | E | F | Fis | G | Gis | A | B | H |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 243/256 | 8/9 | 27/32 | 4/5 | 3/4 | 32/45 | 2/3 | 81/128 | 161/270 | 9/16 | 8/15 |

- Mọi âm của âm giai diatonic thuần đều giữ nguyên, chỉ trừ **A**: chiều dài 161/270 thay vì 162/270 (tức 3/5), nghĩa là A cao lên khoảng **½ comma**. Nhờ đó D–A và A–E mỗi quãng chỉ hẹp ½ comma.
- Quãng 5 Fis–Cis hẹp khoảng 1/10 comma, mức mà "không tai nào nhận ra, dù tinh đến đâu". Mọi quãng 5 còn lại đều thuần, nên mọi quãng 4 cũng thuần.
- Quãng 3 lớn có bốn loại: thuần (C–E, D–Fis, G–H); rộng đúng một comma (64/81); rộng ít hơn một comma; và loại gần như thuần (F–A, A–cis). Quãng 3 nhỏ không lệch quá một comma.
- **Cách chỉnh** chỉ cần quãng 5 thuần và **một quãng 3 lớn thuần**. Khi đã chỉnh tới Fis, ta đặt a sao cho d–a và a–e "rung" như nhau. Ông viết: "người hơi quen chỉnh đàn sẽ không gặp chút khó nào".
::scan kirnberger #5 | Sơ đồ chỉnh âm: chuỗi quãng 5 thuần và một quãng 3 lớn thuần (tr. 14)

## Đọc thêm
- Bảng so sánh với các hệ khác (Pythagore, meantone, Werckmeister, bình quân): [[cac-he-thong-chinh-am]].
- Ý về tính cách riêng của mỗi giọng được Kirnberger nhắc lại khi bàn chuyển giọng: [[chuyen-giong-kirnberger]].
`,
  },
  {
    slug: 'quang-va-thuan-nghich-kirnberger',
    title: 'Quãng, thuận và nghịch (Kirnberger, Abschnitt 2)',
    category: 'harmony',
    aliases: ['quãng theo Kirnberger', 'Von den Intervallen', 'thuận nghịch Kirnberger', 'âm i Kirnberger', 'quãng 7 tự nhiên Kirnberger', 'enharmonic Kirnberger'],
    summary: 'Abschnitt 2 (tr. 14 – 25): bảng quãng trong các điệu thức xưa, sáu điệu thức chính và đích – phó; bốn âm mới đem lại hai giọng trưởng – thứ trên mỗi âm và các quãng cromatic; tiến hành enharmonic; hai bảng gấp về giọng và quãng; danh mục mọi quãng kèm tên đúng; vì sao có thuận và nghịch (tỉ lệ dễ nắm); kèn tự nhiên; và đề xuất thêm âm "i" tỉ lệ 4 : 7.',
    refs: [KIRNBERGER_SRC],
    body: `
Abschnitt 2, *Von den Intervallen*, đặt mọi quãng của âm nhạc "ngày nay" (năm 1774) lên nền tỉ lệ. Bảng quãng chuẩn của thư viện ở [[quang]]; khái niệm thuận – nghịch ở [[thuan-nghich]].

## 1. Quãng trong các điệu thức xưa [^kirnberger-1774, tr. 14 – 17]
::scan kirnberger #6 | Bảng các quãng trong các điệu thức của người xưa: mỗi hàng là một âm gốc, mỗi cột là một bậc (tr. 15)
- Không có hai âm gốc nào có bộ quãng giống hệt nhau. C và F chẳng hạn khác nhau ở quãng 4 (3/4 với 20/27) và ở quãng 6.
- Từ đó có **sáu điệu thức**. Điệu thức trên H bị bỏ vì quãng 5 của nó không dùng được. Chú thích 10 ghi tên: C ionisch, D dorisch, E phrygisch, F lydisch, G mixolydisch, A aeolisch. Mỗi điệu thức lại có hai dạng: **đích** (*authentisch*, từ âm gốc lên quãng 8) và **phó** (*plagalisch*, từ quãng 4 dưới lên quãng 5 trên), thành mười hai. Nếu áp lối này cho hai mươi bốn giọng hiện nay thì được bốn mươi tám.
::scan kirnberger #7 | Đích và phó: tầm của điệu thức ionisch theo hai cách (tr. 16)
- Có ba cỡ quãng 2 (8/9, 9/10, 15/16). Hai cỡ đầu được coi là một và gọi là quãng 2 lớn. Quãng 3 lớn là 4/5. Quãng 3 nhỏ là 5/6, và cả 27/32 cũng được coi là quãng 3 nhỏ. Quãng 4 và quãng 5 chỉ có một cỡ. Vì thế F–H (32/45) không được gọi là quãng 4 mà gọi là **tritonus**, còn thể đảo của nó, H–F, gọi là **quãng 5 sai** (*falsche Quinte*). Chú thích 11: đảo quãng là hạ âm trên xuống một quãng 8.

## 2. Bốn âm mới thay đổi mọi thứ [^kirnberger-1774, tr. 17 – 20]
1. Mỗi âm có mười hai quãng thay vì bảy.
2. Mỗi âm gốc có **hai giọng diatonic**: giọng cứng và giọng mềm, chẳng hạn C dur và C mol.
3. Có thêm các quãng cromatic như quãng 2 nhỏ Cis, quãng 4 tăng Fis. Nhờ đó giai điệu và hoà âm đa dạng hơn nhiều, chuyển giọng nhanh hơn, và các quãng tăng, giảm giúp "diễn tả các loại cảm xúc" (*Leidenschaften*).
::scan kirnberger #8 | Tiến hành cromatic: bước nửa cung nhỏ cho giai điệu "sức biểu cảm lớn nhất" (tr. 18)
- **Enharmonic**: trên đàn phím, một phím đóng nhiều vai. Cùng một phím có thể là Cis, quãng 3 lớn của A, hoặc Des, quãng 3 nhỏ của B. Hai vai ấy cách nhau 125/128, gọi là *enharmonisches Comma*. Chú thích 16: nói Cis và Des khác nhau "một comma" là sai, vì comma thường (80/81) là hiệu giữa hai quãng cùng tên (quãng 3 lớn 4/5 và 64/81).
::scan kirnberger #11 | Tiến hành enharmonic: "nhỏ nhất và tinh tế nhất trong âm nhạc ngày nay" (tr. 19)
- Kirnberger tiếc là hệ thống hiện nay không thật sự có quãng enharmonic. Ông dẫn Plutarch (*Về âm nhạc*, ch. 17): giống enharmonic từng được các nhà soạn nhạc lớn nhất Hy Lạp dùng và coi là hoàn hảo nhất.

## 3. Hai bảng gấp [^kirnberger-1774, tr. 19 – 20]
::scan kirnberger #9 | Bảng I (gấp sau tr. 18): mọi giọng trưởng và thứ trên mười hai âm, theo chỉnh âm của Kirnberger
::scan kirnberger #10 | Bảng II (gấp sau tr. 18): mọi quãng diatonic và cromatic trên mỗi âm; dấu × đánh dấu tên nên dùng khi một cột có hai tên
- Bảng I dùng để so mọi giọng trưởng với C dur (mẫu thuần) và mọi giọng thứ với A mol. G dur, chẳng hạn, chỉ lệch ở quãng 2.
- Bảng I cũng giúp chọn giọng khi dịch giọng. Một bản C dur không nên dịch sang Dis dur hay Fis dur nếu muốn giữ tính cách của nó.
- Chú thích 18 nói sơ về lý do dùng quãng cromatic trong giọng diatonic, chẳng hạn hợp âm có quãng 3 lớn và quãng 7 trên bậc 2 khi chuyển sang G.
::scan kirnberger #12,#13 | Hợp âm 3 lớn + 7 trên bậc 2 và thể đảo của nó: sinh ra đồng âm tăng (chú thích 18, tr. 20)

## 4. Danh mục quãng [^kirnberger-1774, tr. 21 – 23]
| Quãng | Gốc gác theo sách | Đảo thành |
|---|---|---|
| Đồng âm tăng (Cis trên C) | nâng một âm "vì lý do hoà âm đưa ra" | quãng 8 giảm |
| Quãng 2 nhỏ | nửa cung lớn 15/16, như E–F | quãng 7 lớn |
| Quãng 2 lớn | cung lớn 8/9 hoặc cung nhỏ 9/10 | quãng 7 nhỏ |
| Quãng 2 tăng | quãng 2 lớn được nâng | quãng 7 giảm |
| Quãng 3 sai (*falsche Terz*, quãng 3 giảm) | lấy quãng 3 lớn thay quãng 3 nhỏ trong hợp âm (chú thích 19: Dis trên F) | quãng 6 tăng |
| Quãng 4 giảm | quãng 6 nhỏ trừ quãng 3 lớn | quãng 5 tăng |
| Quãng 4 đúng (*vollkommene Quarte*), 3/4 | | quãng 5 đúng |
| Quãng 4 tăng = tritonus, 32/45 | có sẵn trong âm giai cổ | quãng 5 sai |
::scan kirnberger #14 | Quãng 3 sai Dis–F và thể đảo của nó là quãng 6 tăng, sinh từ thể đảo 2 của hợp âm 7 (chú thích 19, tr. 21)

## 5. Vì sao có thuận và nghịch [^kirnberger-1774, tr. 23 – 25]
- Quãng được xét theo hai mặt. Trong giai điệu, quãng dễ hay khó hát. Trong hoà âm, quãng thuận hay nghịch. Theo kinh nghiệm, quãng thuận cũng là quãng dễ hát nhất.
- Theo ông, "phần lớn các triết gia" cho rằng tỉ lệ càng dễ nắm thì quãng càng thuận, và điều này khớp với cảm nhận. Thứ tự: đồng âm 1 : 1, rồi quãng 8 1 : 2 ("ta nghe hai âm, nhưng không phải hai *thứ* âm"), quãng 5 2 : 3, quãng 4 3 : 4, quãng 3 lớn 4 : 5, quãng 3 nhỏ 5 : 6. Quãng 2 lớn 8 : 9 thì nghịch.
- Quãng 3 nhỏ vẫn thuận dù hơi thấp. Từ đó ông suy ra ranh giới giữa thuận và nghịch nằm quanh tỉ lệ **6 : 7**.
- **Kèn tự nhiên**. Người thổi trumpet và horn tưởng kèn mới làm b và a quá thấp, f quá cao. Thật ra đó là "những âm thật của tự nhiên": các bồi âm 7, 11, 13.
- **Đề xuất âm "i"** (chú thích 24). Nên thêm vào hệ thống âm có tỉ lệ 4 : 7 với âm gốc. Với C, âm này nằm giữa A và B. Khi ấy C – E – G – i không còn là hợp âm 7 nghịch mà là **một hợp âm bốn âm thuận**. Bằng chứng ông đưa ra: các nhà hoà âm giỏi nhất đôi khi xử lý quãng 7 nhỏ và quãng 6 tăng như thuận âm, không giải quyết; và quãng 6 tăng 128/225 chỉ lệch rất ít khỏi 4/7.
- **Các quãng thuận**: quãng 3 nhỏ 5/6 và quãng 6 lớn 3/5; quãng 3 lớn 4/5 và quãng 6 nhỏ 5/8; quãng 4 3/4 và quãng 5 2/3; cộng thêm đồng âm và quãng 8. Thật ra chỉ có hai loại, vì quãng 6 là quãng 3 đảo, quãng 5 là quãng 4 đảo. Đừng để tên gọi đánh lừa: quãng 8 tăng, quãng 4 tăng, quãng 5 tăng đều là nghịch. Mọi quãng khác đều nghịch.

## Đọc thêm
- Bảng quãng chuẩn của thư viện: [[quang]]. Thuận và nghịch theo các thời kỳ: [[thuan-nghich]].
- Hợp âm 6 tăng như thể đảo của hợp âm 7: [[hop-am-sau-tang]].
`,
  },
  {
    slug: 'hop-am-va-nghich-am-kirnberger',
    title: 'Hợp âm, nghịch âm chính yếu và nghịch âm ngẫu nhiên (Kirnberger, Abschnitt 3)',
    category: 'harmony',
    aliases: ['Von den Accorden', 'nghịch âm chính yếu', 'nghịch âm ngẫu nhiên', 'wesentliche Dissonanz', 'zufällige Dissonanz', 'Vorhalt Kirnberger', 'bốn bảng hợp âm Kirnberger'],
    summary: 'Abschnitt 3 (tr. 26 – 33): mọi hợp âm thuận chỉ là hợp âm ba và hai thể đảo; nghịch âm ra đời từ việc giữ lại một âm để "trì hoãn" thuận âm (nốt treo, phải chuẩn bị và giải quyết, bỏ được nên gọi là ngẫu nhiên); quãng 7 thêm vào hợp âm át để xác định giọng (nghịch âm chính yếu, không bỏ được); bốn loại hợp âm và bốn bảng gấp.',
    refs: [KIRNBERGER_SRC],
    body: `
Abschnitt 3, *Von den Accorden*, là chỗ đặt nền cho cả cuốn sách. Ở đây Kirnberger chia nghịch âm thành **nghịch âm ngẫu nhiên** và **nghịch âm chính yếu**. Đây là cách chia mà mọi phần sau đều dựa vào.

## 1. Hợp âm thuận [^kirnberger-1774, tr. 26 – 27]
- Theo ông, mọi giai điệu thời nay đều có hoà âm đi kèm, kể cả aria chỉ có một giai điệu. Hợp âm (*Accord*) là âm thanh gồm nhiều âm; bản nhạc là một chuỗi hợp âm.
- Hợp âm thuận là hợp âm mà mọi âm thuận với âm gốc **và** với nhau. Hợp âm nghịch là hợp âm có ít nhất một âm nghịch với âm gốc hay với âm khác.
- Trong một quãng 8 chỉ có ba cách xếp đủ các quãng thuận: 3 – 5 – 8 (**hợp âm ba hoàn hảo**), 3 – 6 – 8 (**hợp âm 6**) và 4 – 6 – 8 (**hợp âm 6/4**).
::scan kirnberger #15 | Ba hợp âm thuận chỉ là một hợp âm ba với âm khác nhau ở bass (tr. 27)
- Ba hợp âm ấy gồm cùng các âm, chỉ khác âm nằm ở bass. Hai cái sau là các **thể đảo** (*Verwechslungen*) của hợp âm ba. Ông kết luận: "mọi hợp âm thuận là một hợp âm ba hoặc một thể đảo của nó". Xem [[hop-am-ba]], [[the-dao-hop-am]].

## 2. Nghịch âm ra đời thế nào [^kirnberger-1774, tr. 27 – 29]
- Nghịch âm làm hoà âm kém đầy và khó nghe hơn. Vậy người đầu tiên dùng nó hẳn phải có lý do để bỏ một hoà âm hoàn hảo mà lấy một hoà âm kém hơn.
- Theo Kirnberger, lý do là ý muốn làm hoà âm "hấp dẫn hơn": không đánh đủ hoà âm ngay mà cố tình để thiếu một chút, khơi lên một khao khát rồi bù lại ngay sau đó, để tai được thoả mãn nhiều hơn.
::scan kirnberger #16 | Giữ lại một âm của hợp âm trước: a quãng 9 sang quãng 8, b quãng 7 sang quãng 6, c quãng 4 sang quãng 3 (tr. 27)
::scan kirnberger #17 | Giữ lại hai âm cùng lúc: 4 và 9 trên D, 7 và 9 trên F, 4 và 6 trên G (tr. 28)
- Gọi đó là **nốt treo** (*Vorhalt*): một âm nghịch tạm chiếm chỗ của một âm thuận, rồi trong khi âm gốc vẫn còn vang, nó đi vào thuận âm gần nhất.
::scan kirnberger #18 | Đánh mới quãng 4 và quãng 9 mà không chuẩn bị: "cứng và khó chịu" (tr. 29)
- Từ đó có hai luật. **Chuẩn bị** (*Vorbereitung*): âm nghịch phải có sẵn trong hợp âm trước và nằm lại. **Giải quyết** (*Auflösung*): âm nghịch phải đi vào thuận âm mà nó thay chỗ. Chỉ nhờ hai luật này mà nghịch âm "nối hợp âm sau với hợp âm trước, như để chúng chảy vào nhau", và vì thế trở nên dễ nghe.
::scan kirnberger #19 | Bass cũng treo được: c nằm lại dưới hợp âm G đảo 1 (tr. 29)
- Treo ở bass "có phần cứng hơn".

## 3. Nghịch âm ngẫu nhiên [^kirnberger-1774, tr. 30]
- Nghịch âm sinh ra theo cách trên gần như luôn bỏ được mà không gây lỗi hay chỗ mơ hồ nào. Vì thế Kirnberger gọi chúng là **nghịch âm ngẫu nhiên** (*zufällige Dißonanzen*).
- Chú thích 26 nói nốt treo chỉ làm hoà âm thuần chậm lại. Đôi khi nó sửa được quãng song song giữa các bè trên: bỏ nốt treo đi thì Discant và Tenor sẽ đi quãng 5 liền. Nhưng quãng 8, quãng 5 liền giữa bè trên và bass thì treo không cứu được.
::scan kirnberger #21,#22 | Nốt treo che quãng 5 giữa các bè trên, nhưng không sửa được quãng 8 liền với bass (chú thích 26, tr. 30)

## 4. Nghịch âm chính yếu [^kirnberger-1774, tr. 31 – 32]
::scan kirnberger #20 | Trong C dur, đi từ C sang G: hợp âm G thuận để tai lưỡng lự; thêm F (quãng 7) thì giọng được xác định (tr. 30)
- Giả sử ta đang ở C dur rồi đi tới hợp âm ba G. Tai người sành nhạc sẽ không chắc hợp âm ấy thuộc giọng nào: nó có thể là hoà âm bậc 5 của C, cũng có thể là hợp âm chủ của G, và khi đó ta có thể kết ở đó.
- Muốn quay về C thì thêm **quãng 7 (F)**. F thuộc C dur mà không thuộc G dur (G dur có Fis), nên tai biết ngay mình vẫn ở C. Đồng thời âm nghịch ấy đòi đi tiếp tới một hợp âm để được giải quyết.
- Kết luận của ông: quãng 7 thêm vào hợp âm ba **xác định một chuyển điệu đang mơ hồ và chuẩn bị tai cho hoà âm kế tiếp**. Nó không bỏ được, vì bỏ đi thì sinh mơ hồ, "mà mơ hồ luôn là lỗi". Nó không đứng thay quãng 6 hay quãng 8 mà có chỗ riêng của nó. Vì vậy ông gọi nó là **nghịch âm chính yếu** (*wesentliche Dißonanz*).
- Quãng 7 này nghịch nhẹ hơn nốt treo, nhất là khi trong hợp âm không có quãng 8. Nó cũng phải được chuẩn bị, theo một trong hai cách: một âm ở bè trên nằm lại (a), hoặc âm gốc mới đi tới dưới một âm đã có sẵn (b).
::scan kirnberger #24 | Hai cách chuẩn bị quãng 7 chính yếu (tr. 32)
::scan kirnberger #25 | Hợp âm 7 và các thể đảo: a hợp âm 7; b 6/5; c 6/4/3; d hợp âm 2 (tr. 32 – 33)

## 5. Bốn loại hợp âm và bốn bảng [^kirnberger-1774, tr. 33]
| Loại | Gồm | Nguồn |
|---|---|---|
| 1. Thuận | hợp âm ba và các thể đảo | — |
| 2. Nghịch với nghịch âm chính yếu | hợp âm 7 và các thể đảo | thêm quãng 7 |
| 3. Nghịch với nghịch âm ngẫu nhiên | hợp âm thuận có nốt treo | treo |
| 4. Hỗn hợp | hợp âm 7 có thêm nốt treo | cả hai |

Muốn tìm mọi hợp âm có trong hệ thống âm hiện nay, làm theo ba bước. Thứ nhất, lấy mọi hợp âm ba và các thể đảo. Thứ hai, thêm quãng 7 vào mỗi loại hợp âm ba, rồi lấy các thể đảo. Thứ ba, thêm mọi nốt treo có thể vào hai lớp trên. Bốn bảng gấp sau trang 32 trình bày đủ các hợp âm trong C dur và A mol:
::scan kirnberger #26 | Bảng I: hợp âm thuận ở mọi dạng (hợp âm ba trưởng, thứ, giảm và hai thể đảo)
::scan kirnberger #27 | Bảng II: hợp âm 7 chính yếu và các thể đảo
::scan kirnberger #28 | Bảng III: hợp âm thuận có một hay nhiều nghịch âm ngẫu nhiên làm nốt treo
::scan kirnberger #29 | Bảng IV: hợp âm 7 và các thể đảo có nốt treo

## Đọc thêm
- Hợp âm 7 trong thư viện: [[hop-am-bay]]. Nốt treo và các nốt ngoài hợp âm: [[not-ngoai-hop-am]].
- Từng hợp âm được bàn chi tiết ở hai bài sau: [[hop-am-ba-va-hop-am-sau-kirnberger]], [[hop-am-bay-va-not-treo-kirnberger]].
`,
  },
  {
    slug: 'hop-am-ba-va-hop-am-sau-kirnberger',
    title: 'Hợp âm ba, hợp âm 6 và hợp âm 6/4 (Kirnberger, Abschnitt 4, phần 1)',
    category: 'harmony',
    aliases: ['nhân đôi theo Kirnberger', 'hợp âm 6/4 thuận', '6/4 thuận và 6/4 nghịch', 'Quart-Sexten-Accord', 'Sexten-Accord Kirnberger', 'Tonica Dominante Kirnberger'],
    summary: 'Abschnitt 4, mục 1 – 3 (tr. 34 – 59): hợp âm ba trưởng, thứ, giảm và chỗ của chúng; luật nhân đôi (không nhân đôi dẫn âm hay quãng 3 lớn hoá biến); hợp âm ba giảm chỉ có một đường đi; ba loại hợp âm 6 và khi nào được hay phải nhân đôi bass; chuỗi hợp âm 6 để kéo dài câu; hợp âm 6/4 thuận khác hẳn 6/4 do nốt treo, cùng các dấu hiệu nhận biết và bass nền.',
    refs: [KIRNBERGER_SRC],
    body: `
Abschnitt 4 có tên *Anmerkungen über die Beschaffenheit und den Gebrauch der Accorde*, "nhận xét về bản chất và cách dùng các hợp âm". Đây là phần hoà âm thực hành dày nhất của sách. Bài này đọc ba mục đầu; mục 4 – 8 ở [[hop-am-bay-va-not-treo-kirnberger]].

## 1. Hợp âm ba [^kirnberger-1774, tr. 34 – 39]
::scan kirnberger #30 | Ba loại hợp âm ba: lớn (♮), nhỏ hay mềm (♭), giảm (tr. 34)
- Hợp âm ba lớn có "hoà âm hoàn hảo nhất mà một hợp âm có thể có", nên đem lại sự yên nghỉ lớn nhất. Vì thế người xưa kết cả những bản ở giọng thứ bằng hợp âm này. Ngày nay không ai còn ngại kết bằng hợp âm ba thứ.
- Bản nhạc thường mở đầu bằng hợp âm ba chủ, vì nó báo giọng ngay. Ba âm 3, 5 và 8 được gọi là *chordae essentiales*. Chỗ của hợp âm ba hoàn hảo là **đầu và cuối** bản hay cuối một đoạn lớn.
- Hợp âm ba giảm không dùng để mở đầu, vì nó không báo giọng, cũng không dùng để kết, vì nó không đủ hoàn hảo.
- Chú thích 28 ghi các từ mượn tiếng Pháp mà sách dùng: *Tonica* (bậc 1), *Dominante* hay *Oberdominante* (bậc 5), *Unterdominante* (bậc 4), *Mediante* (bậc 3), *Untermediante* (bậc 6).
::scan kirnberger #31 | Hợp âm ba bỏ quãng 8 hay quãng 5 và nhân đôi âm khác; đôi khi phải nhân đôi quãng 5 để tránh quãng 5, 8 liền (tr. 35)

### Luật nhân đôi
- Quãng 3 lớn được nhân đôi trên Tonica và Unterdominante. **Không được nhân đôi trên Dominante**, vì ở đó nó là dẫn âm. Dẫn âm phải đi lên, nên nhân đôi thì hai bè cùng lên và thành quãng 8 cấm.
::scan kirnberger #32 | Nhân đôi quãng 3 lớn trên át: quãng 8 cấm (tr. 36)
- Trên Tonica cũng không nhân đôi quãng 3 lớn nếu sau đó bass lên quãng 4 hay xuống quãng 5 (sang IV), vì cũng sinh quãng 8.
::scan kirnberger #33 | Nhân đôi E trên hợp âm C rồi sang F: quãng 8 (tr. 36)
- Hát âm giai trưởng đi lên, tới bậc 7 ta không thể quay lại hay đi đâu khác ngoài lên quãng 8.
::scan kirnberger #34 | Dẫn âm chỉ có một đường: lên (tr. 36)
- Quãng 3 lớn **ngẫu nhiên** (có dấu × trên bass) cũng không nhân đôi, vì nó thường là dẫn âm của giọng sắp chuyển tới.
::scan kirnberger #35 | α dẫn âm của G, β của A, γ của C (tr. 37)
- Mọi quãng 3 lớn không phải dẫn âm, và mọi quãng 3 nhỏ, đều nhân đôi được để tránh quãng 5, 8 cấm.
::scan kirnberger #36 | Nhân đôi quãng 3 để tránh quãng 5, 8 liền (tr. 37)
- Có trường hợp trông như trái luật. Đó là khi đã chuyển sang giọng khác, nên quãng 3 lớn ấy không còn là dẫn âm.
::scan kirnberger #37 | Đã sang G dur: nhân đôi quãng 3 của hợp âm G được (tr. 37)
- Trong giọng thứ, quãng 3 của Dominante cũng không nhân đôi.

### Hợp âm ba giảm
- Chỉ dùng để nối các hợp âm. Nó nằm trên bậc 7 của giọng trưởng và bậc 2 của giọng thứ.
::scan kirnberger #38 | Hợp âm ba giảm và các dạng nhân đôi (tr. 38)
- Nó chỉ có một đường đi: bass lên quãng 4. Trong giọng trưởng, nó đi vào hợp âm ba thứ; trong giọng thứ, đi vào hợp âm ba trưởng hay thể đảo. Ở thể đảo, bass có thể xuống quãng 3, lên nửa cung, hoặc xuống một cung để vào hợp âm 6.
::scan kirnberger #39 | Các đường đi của hợp âm ba giảm (tr. 38)
- Quãng 5 giảm **trong hợp âm ba giảm** là thuận, không cần giải quyết xuống.
::scan kirnberger #40 | Quãng 5 giảm trong hợp âm ba giảm không giải quyết (tr. 38)
- **Hợp âm ba "đếm bằng dòng kẻ"** (tr. 39). Một số người kể thêm các hợp âm ba có quãng 3 tăng, giảm. Kirnberger bác bỏ: những hợp âm ấy không thuận mà hoàn toàn nghịch. "Ai muốn dựng quãng 3, quãng 5 bằng cách đếm dòng kẻ thì rơi vào sai lầm, từ đó sinh ra mọi thứ chói tai có thể có." Ông kết luận: "Chỉ có thể chứng minh thuận âm từ tỉ lệ dao động hay cách chia monochord, không từ các bậc trên dòng kẻ và khe của khuông nhạc."
::scan kirnberger #41,#42 | Những "hợp âm ba" và "hợp âm 7" dựng bằng cách đếm dòng kẻ: "ai chịu nổi?" (tr. 39)

## 2. Hợp âm 6 [^kirnberger-1774, tr. 39 – 50]
### A. Hợp âm 6 từ hợp âm ba trưởng
- Đây là hợp âm dùng nhiều nhất sau hợp âm ba. Ít khi dùng để mở đầu và **không bao giờ** dùng để kết.
::scan kirnberger #43 | Ba cách xếp: a 6 – 6 – 3, b 3 – 3 – 6, c 6 – 8 – 3 (tr. 40)
- **Khi nào không lấy quãng 8 của bass** (tức không nhân đôi bass):
  1. Khi hợp âm 6 đặt trên dẫn âm của âm sắp tới. Bass phải lên âm chủ, nên quãng 8 của bass cũng lên theo và thành quãng 8 liền.
  2. Khi bass có dấu nâng ngẫu nhiên, như Cis là quãng 3 lớn của A. Lấy quãng 8 tức là nhân đôi quãng 3 lớn.
- Trong hai trường hợp trên, dùng hai quãng 6 và một quãng 3 nhỏ (f), hoặc nhân đôi quãng 3 (g).
::scan kirnberger #44 | d quãng 8 liền vì nhân đôi dẫn âm ở bass; f, g cách sửa (tr. 40)
- Luật này chỉ áp dụng khi bass thật sự đi lên nửa cung. Nếu H đã là bậc 3 của G (đã chuyển giọng) thì lấy quãng 8 không hại gì. Có lúc lại **phải** lấy quãng 8, để giải quyết một quãng 9.
::scan kirnberger #45,#46,#47 | Khi H không còn là dẫn âm, lấy quãng 8 được; ở δ quãng 8 cần cho việc giải quyết quãng 9 (tr. 41)
- Tổng quát hơn: không lấy quãng 8 khi từ hợp âm 6 bass lên nửa cung vào hợp âm ba.
::scan kirnberger #48,#49,#50,#51 | Bass lên nửa cung từ hợp âm 6 vào hợp âm ba: không lấy quãng 8 (tr. 42)
- Một số tiến hành bass khác cũng không cho lấy quãng 8, vì sẽ sinh quãng 8 (β) hoặc quãng 5 (γ) ở hợp âm sau. Nếu đã buộc phải có quãng 8 thì cho hai bè cùng đi vào quãng 5 ở hợp âm sau.
::scan kirnberger #55,#56 | Quãng 8 trên hợp âm 6 sinh quãng 8, quãng 5; cách thoát (tr. 43)
- Ngược lại, **phải** lấy quãng 8 khi từ hợp âm 6 bass lên quãng 3 nhỏ vào hợp âm ba. Nhân đôi quãng 6 ở đó sẽ sinh quãng 5 ẩn.
::scan kirnberger #57 | 1 phải lấy quãng 8; 3 nhân đôi quãng 6 sinh quãng 5 ẩn (tr. 43)
- Hợp âm 6 này (6 nhỏ, 3 nhỏ) ngồi trên bậc 3, 6 và 7.

### B. Hợp âm 6 từ hợp âm ba thứ
- Cách xử lý tương tự. Phải cẩn thận ở hợp âm ba theo sau: cho quãng 8 và quãng 6 cùng xuống vào quãng 5 (1). Cách 2 sẽ sinh quãng 2 tăng f – gis, mà ông gọi là "khó chịu".
::scan kirnberger #59,#60 | Hợp âm 6 từ hợp âm ba thứ và hợp âm ba theo sau (tr. 44 – 45)

### C. Hợp âm 6 từ hợp âm ba giảm
- Nhân đôi được cả quãng 3 lẫn quãng 6. Hợp âm này chỉ có hai đường đi: lên một bậc vào hợp âm ba (thứ hay trưởng) hoặc vào thể đảo 1 của nó; hoặc xuống một cung vào hợp âm 6 hay hợp âm gốc.
::scan kirnberger #61,#62,#63,#64 | Các đường đi của hợp âm 6 từ hợp âm ba giảm (tr. 45 – 46)
- Chú thích 29: có thể nhân đôi cả quãng 3 nhỏ, và "các nhà soạn nhạc giỏi nhất làm vậy không chút ngần ngại". Ông nói ra điều này vì có người cho rằng quãng 5 giảm H – F không phải thuận âm. Nếu họ đúng thì ở thể đảo nó không được nhân đôi mà phải giải quyết như một nghịch âm.
::scan kirnberger #65 | Nhân đôi quãng 3 nhỏ trong hợp âm 6 trên D (chú thích 29, tr. 46)
- Có những trường hợp trông như trái luật: hợp âm 6 lớn lên một bậc vào hợp âm 6, hay xuống một cung vào hợp âm ba. Thật ra hợp âm có dấu * ở đó có nguồn từ hợp âm 7.
::scan kirnberger #67 | Hợp âm có dấu * không phải hợp âm 6 từ hợp âm ba giảm mà sinh từ hợp âm 7 (tr. 47)

### D. Mấy nhận xét chung
- Hai âm nhân đôi có thể cách nhau một quãng 8 hoặc nằm trên cùng một bậc.
::scan kirnberger #68 | Nhân đôi cách quãng 8 và nhân đôi đồng âm (tr. 48)
- Quãng đang có nốt treo thì không nhân đôi: nhân đôi quãng 6 khi quãng 3 có nốt treo, và ngược lại.
::scan kirnberger #69 | Quãng có nốt treo không nhân đôi (tr. 48)
- Trong chuỗi hợp âm 6 đi bậc, đừng nhân đôi quãng 6 (hay quãng 3) hai lần liền, mà hãy xen kẽ.
::scan kirnberger #70 | α quãng 8, quãng 5 khi nhân đôi một quãng hai lần liền; β, γ xen kẽ (tr. 48)
- **Ưu điểm lớn nhất của hợp âm 6**: nó cho bass đi bậc lên xuống, điều mà chuỗi hợp âm ba không làm được vì sẽ sinh quãng 8, quãng 5. Nhờ vậy câu nhạc dài ra theo ý muốn, không phải ngắt quá thường xuyên (xem [[cau-va-ket-kirnberger]]).
::scan kirnberger #71,#72 | Chuỗi hợp âm 6 đi bậc; thêm nốt treo để nối chặt hơn (tr. 49)
- Cần phân biệt quãng 6 của hợp âm 6 với quãng 6 là **nốt treo của quãng 5** trong hợp âm ba. Nốt treo ấy giống quãng 9 với quãng 8 và luôn rơi vào phách mạnh.
::scan kirnberger #73 | Quãng 6 treo trên quãng 5 (tr. 49)
- Bản nhiều bè không kết bằng hợp âm 6. Bicinia (hai bè) thì kết được, nhưng kết bằng hợp âm ba (đồng âm hay quãng 8) vẫn hơn.

## 3. Hợp âm 6/4 thuận [^kirnberger-1774, tr. 50 – 59]
- Đây là hợp âm thuận kém hoàn hảo nhất, nên không dùng để mở đầu hay kết thúc. Nhưng nó có đủ mọi tính chất của thuận âm: quãng 4 và quãng 6 nhân đôi được, vào tự do, không cần đường đi định sẵn hay giải quyết.
::scan kirnberger #74 | α, β 6/4 thuận, âm gốc C; γ quãng 4 và 6 là nốt treo nghịch, âm gốc G (tr. 50)
- Ở γ ta "nghe" âm gốc G. Quãng 4 nghịch với quãng 3 đang vang ngầm trong tai, quãng 6 nghịch với quãng 5.
- Chú thích 30 gọi đây là "những nguyên lý thật" để phân biệt quãng 4 thuận của thể đảo 2 với quãng 4 nghịch của nốt treo. Ông viết: "vẫn còn những nhà soạn nhạc sợ dùng hợp âm 6/4 như thuận âm". 6/4 thuận đứng được ở cả phách mạnh lẫn phách nhẹ, còn 6/4 treo thì luôn ở phách mạnh.
::scan kirnberger #75,#76 | 6/4 thuận ở ô thứ tư: không quãng 4, quãng 6 nào được giải quyết; đó là thể đảo 2 của hợp âm Fis (chú thích 30, tr. 51)
- Có thể mở đầu một đoạn giữa bản bằng 6/4 thuận, nhưng theo ông "chỉ những người hạng nhất mới dám", và người mới học đừng bắt chước.
::scan kirnberger #79 | Mở một đoạn bằng 6/4 thuận: "chỉ những người hạng nhất mới được tự do như vậy" (tr. 52)
::scan kirnberger #78 | Các cách xếp: hai quãng 4 + quãng 6; quãng 4 + hai quãng 6; 4 – 6 – 8; quãng 6 + hai quãng 8 (tr. 52)
- Đôi khi bỏ quãng 4 để giữ một giai điệu đẹp, vì "hoà âm đôi khi phải chịu thiệt một chút cho giai điệu". Thêm quãng 4 vào ở đó sẽ sinh quãng 5 liền. Chú thích 31: khi đã bỏ quãng 4 thì đừng ký số như hợp âm 6 thường. Ông dẫn "Herr Bach", tức [[carl-philipp-emanuel-bach|C. P. E. Bach]], phần 2 cuốn *Versuch über die wahre Art das Clavier zu spielen*.
::scan kirnberger #80 | α bỏ quãng 4 vì giai điệu; thêm quãng 4 sẽ sinh quãng 5 liền (tr. 53)
- Chú thích 32 giải thích **bass nền** (*Grund-Baß*): dòng khuông dưới cùng ghi âm gốc thật của mỗi hợp âm. Từ đây trở đi sách dùng nó liên tục. Xem [[bass-nen-va-phu-luc-kirnberger]].
- Có thể thêm quãng 3 nhỏ (tức quãng 7 nhỏ của âm gốc) vào 6/4 thuận khi sau đó bass lên quãng 4. Kết quả là hợp âm 6/4/3 trên bậc 2. 6/4 nghịch không nhận được quãng 3 nhỏ. 6/4 thuận cũng không thay quãng 6 bằng quãng 5 được, còn 6/4 nghịch thì được.
::scan kirnberger #81,#82,#83 | Dấu hiệu nhận biết 6/4 thuận và 6/4 nghịch: thêm quãng 3 nhỏ, thay quãng 6 bằng quãng 5 (tr. 54 – 55)
- Nếu có hơn ba bè, nên thêm quãng 3 khi có thể, "vì quãng 3 hầu như không thể thiếu ở mọi hợp âm".
- 6/4 thuận vẫn không đủ thuận để làm tai yên, nên không bao giờ đặt nó ở chỗ kết câu.
::scan kirnberger #86 | Sai: 6/4 đặt ở chỗ kết, xem bass nền bên dưới (tr. 56)
- Một số nhà soạn giữ quãng 5 thay quãng 6 trên 6/4 thuận. Kirnberger viết rằng ông "để các bậc thầy giỏi nhất phán xử", nhưng chỉ ra rằng quãng 4 có dấu * phải giải quyết như nốt treo, sai vì đứng ở phách nhẹ, và lại tạo quãng 7 với quãng 5 của bass.
::scan kirnberger #87 | Quãng 5 thay quãng 6 trên 6/4 thuận, kiểu một số nhà soạn dùng (tr. 57)
- Các nhà hoà âm giỏi tránh hai hợp âm 6/4 liền nhau có quãng 4 ở bè trên. Nhưng điều đó lại được nếu âm gốc, hay quãng 3 của âm gốc, vừa nghe ở bass, vì khi ấy âm gốc còn nằm trong tai.
::scan kirnberger #90,#91,#92 | Hai, rồi ba quãng 4 liền ở bè trên (tr. 58)
- **6/4 trên hợp âm ba giảm.** Quãng 4 "lớn" F – h trông như tritonus nhưng tác dụng khác hẳn. Tritonus thật F – h (α) bắt buộc đi vào hợp âm C đảo 1. Còn ở 6/4/3 là thể đảo 2 của hợp âm ba giảm (β), F – h là quãng 4 lớn và không cần đi lên.
::scan kirnberger #93 | α tritonus thật; β quãng 4 lớn trong thể đảo 2 của hợp âm ba giảm (tr. 59)
- Chú thích 35 nhận xét rằng cảm nhận về hoà âm có thể biến một bước nhảy khó hát thành dễ, và ngược lại. Nhảy f – h dễ khi ta nghe âm gốc H, nhưng trên âm gốc B thì h trái tai và gần như không hát trúng.

## Đọc thêm
- Thể đảo hợp âm trong thư viện: [[the-dao-hop-am]]. Dẫn giọng: [[dan-giong]].
`,
  },
  {
    slug: 'hop-am-bay-va-not-treo-kirnberger',
    title: 'Hợp âm 7, các thể đảo và nốt treo (Kirnberger, Abschnitt 4, phần 2)',
    category: 'harmony',
    aliases: ['hợp âm 7 Kirnberger', 'quãng 7 chính yếu', 'quãng 7 không thật', 'unächte Septime', 'nốt treo Kirnberger', 'Vorhalt quãng 4 và quãng 9', 'Septimen-Accord Kirnberger'],
    summary: 'Abschnitt 4, mục 4 – 8 (tr. 60 – 80): hai tác dụng của quãng 7 chính yếu (phá cảm giác kết và dẫn về chủ); vì sao hợp âm 7 át luôn có quãng 3 lớn; quãng 7 lớn, nhỏ, giảm; quãng 7 "không thật" sinh từ quãng 9; ba thể đảo và chỗ của chúng; nốt treo quãng 4 và quãng 9 như nhịp thơ ngắt giữa từ; mọi cách chuẩn bị và giải quyết; cách phân biệt quãng 7 treo với quãng 7 chính yếu.',
    refs: [KIRNBERGER_SRC],
    body: `
Tiếp theo [[hop-am-ba-va-hop-am-sau-kirnberger]], bài này đọc mục 4 – 8 của Abschnitt 4. Đối chiếu với [[hop-am-bay]] và [[not-ngoai-hop-am]] trong thư viện.

## 1. Quãng 7 chính yếu [^kirnberger-1774, tr. 60 – 66]
- Quãng 7 được thêm vào hợp âm ba trên át mỗi khi muốn dẫn hoà âm từ át về âm gốc. Ông dặn: muốn hiểu phần này thì phải đọc phần về kết ở Abschnitt 6 trước.
- **Tác dụng thứ nhất: phá cảm giác yên.** Ở bất cứ chỗ nào lẽ ra tai sẽ nghỉ, thêm quãng 7 vào thì tai không nghỉ được nữa. Vì vậy quãng 7 dùng theo cách này phải đặt ở chỗ mà không có nó thì sẽ thành kết, tức trên Dominante hay Tonica.
::scan kirnberger #94 | Mỗi hợp âm có quãng 7: không chỗ nào tai dừng được (tr. 60)
- **Tác dụng thứ hai: dẫn về.** Quãng 7 dẫn tai từ âm gốc mang nó, coi như một át, tới âm chủ của át ấy để nghỉ. Vì thế sau quãng 7, hoà âm thường đi lên quãng 4 hay xuống quãng 5.
- Muốn kết thật trọn: đặt quãng 3 lớn của hợp âm 7 át ở bè trên cùng để nó lên quãng 8 (a). Kết kém trọn hơn khi quãng 3 hoặc quãng 5 của chủ nằm trên cùng (b, c).
::scan kirnberger #96 | a kết trọn nhất, quãng 3 lớn của át lên quãng 8; b, c kém trọn hơn (tr. 61)
- Chú thích 37: hợp âm 7 trên át **luôn có quãng 3 lớn**, kể cả trong giọng thứ. Trong C mol vẫn lấy G – H – D – F, vì quãng 3 lớn ấy là dẫn âm của chủ.
::scan kirnberger #97 | Hợp âm 7 át trong C mol vẫn có H (chú thích 37, tr. 61)
- Nếu thấy một nhà hoà âm giỏi đặt quãng 3 nhỏ trên át, đó là dấu hiệu họ sắp rời giọng.
::scan kirnberger #100 | Quãng 3 nhỏ trên át: hoà âm sắp sang C mol (tr. 62)
- Có khi quãng 7 dường như đi lên một bậc vào hợp âm ba. Thật ra quãng 7 ấy là **quãng 9 của âm gốc thật** (E), và nó được giải quyết ở hợp âm sau.
::scan kirnberger #98,#99 | "Quãng 7" lên một bậc: thật ra là quãng 9 của âm gốc E (tr. 62)
- Luật chung: sau mọi quãng 7 chính yếu, bass nền lên quãng 4 hay xuống quãng 5 và có hợp âm ba, trừ khi lấy thể đảo.
- "Hợp âm 7" mà sau đó bass lên một bậc thật ra là hợp âm 6 có quãng 7 treo thay quãng 6, tức một nghịch âm ngẫu nhiên.
::scan kirnberger #101 | Quãng 7 là nốt treo của quãng 6 (tr. 63)
- Hợp âm 7 thường kèm quãng 3 và quãng 5. Để tránh quãng 5 liền, có thể lấy quãng 8 thay quãng 5.
::scan kirnberger #102,#103 | Quãng 5 liền ở hợp âm 7 và cách sửa bằng quãng 8 (tr. 63 – 64)
- Hợp âm 7 có hai dấu chỉ đường: chính quãng 7 (đi xuống vào quãng 3 của giọng mới) và quãng 3 lớn (dẫn âm, đi lên).

### Quãng 7 nhỏ, lớn, giảm [^kirnberger-1774, tr. 64 – 65]
| Quãng 7 | Đứng trên | Dẫn tới |
|---|---|---|
| Nhỏ | hợp âm ba trưởng trên át | kết về chủ (a, b, c) |
| Nhỏ | hợp âm ba thứ trên bậc 2, 3, 6 | kết vào bậc 5, 6, 2 (d, e, f) |
| Nhỏ | hợp âm ba giảm trên dẫn âm, khi dẫn âm thành át của giọng sau | (g) |
| Lớn | hợp âm ba trưởng trên Tonica và Unterdominante | trên IV dẫn tới hợp âm ba giảm, không dẫn tới kết thật |
| Giảm | không hợp âm ba nào nhận nó làm nghịch âm chính yếu | xem chuyển giọng enharmonic ở Abschnitt 8 |
::scan kirnberger #104 | Quãng 7 nhỏ trên các hợp âm ba thứ dẫn tới kết ở bậc 5, 6, 2 (tr. 64)
::scan kirnberger #105 | Quãng 7 lớn trên Tonica và Unterdominante (tr. 65)

### Chuẩn bị và giải quyết
::scan kirnberger #106 | Mọi cách chuẩn bị quãng 7: a, b bè đi vào quãng 7 ở phách nhẹ; c – g âm 3, 5 hay 8 của gốc trước nằm lại thành quãng 7 của gốc mới (tr. 65)
- Quãng 7 luôn giải quyết vào quãng 3 của âm gốc mới ở phách mạnh ô sau. Nếu sau hợp âm 7 ta đi vào thể đảo 1 của hợp âm đích, quãng 7 sẽ giải quyết vào quãng 8 của bass, tức thành quãng 8 ẩn. Vì vậy các bậc thầy cấm người mới học làm vậy. Người giỏi chỉ làm trong **chuyển động xích** (*Kettenbewegung*).

## 2. Quãng 7 "không thật" [^kirnberger-1774, tr. 66 – 67]
- Hễ có hợp âm 7 mà sau đó bass không lên quãng 4 hay xuống quãng 5, thì đó là dấu hiệu quãng 7 ấy không phải nghịch âm chính yếu mà là một quãng khác đã thành quãng 7 do đảo âm gốc. Sau quãng 7 "không thật", bass thường lên một bậc.
::scan kirnberger #107 | Quãng 7 không thật, có bass nền bên dưới: trên F thật ra là quãng 9 của âm gốc D (tr. 66)
::scan kirnberger #108 | Thể đảo 1 của hợp âm E đánh lướt qua trước khi giải quyết (tr. 67)

## 3. Ba thể đảo [^kirnberger-1774, tr. 67 – 71]
| Thể đảo | Âm ở bass | Ngồi ở | Nghịch âm |
|---|---|---|---|
| 6/5 (*Quint-Sexten-Accord*) | quãng 3 của át | dẫn âm của giọng đích | quãng 5; âm gốc thật thấp hơn bass một quãng 3 |
| 6/4/3 (*Terz-Quart-Sexten*) | quãng 5 của át | bậc 2 của giọng đích, dẫn xuống một cung | quãng 3 |
| 4/2 (*Secunden-Accord*) | quãng 7 | Unterdominante | nghịch âm ở bass, phải xuống một bậc vào hợp âm 6 |
::scan kirnberger #109 | Quãng 7 của G thành quãng 5 trên H (tr. 67)
::scan kirnberger #111 | Chuẩn bị và giải quyết quãng 3 của hợp âm 6/4/3 (tr. 69)
- Khi hợp âm 6/4/3 thiếu quãng 4, quãng 3 lại đi lên để hợp âm 6 theo sau có quãng 3, vì "quãng 3 không thể thiếu ở mọi hợp âm". Ông nói có thể hiểu là bass làm phần giải quyết qua việc đảo.
::scan kirnberger #112 | Quãng 3 nghịch đi lên khi hợp âm thiếu quãng 4 (tr. 69)
- Ở hai hay ba bè, đừng lẫn hợp âm 6 lớn (thể đảo 1 của hợp âm ba giảm: quãng 6 lớn lên, quãng 3 nhỏ xuống) với 6/4/3. Bass nền cho thấy nguồn gốc của mỗi cái.
::scan kirnberger #113 | Hai hợp âm giống nhau trên giấy, khác nguồn: xem bass nền (tr. 70)
::scan kirnberger #110,#114 | Hợp âm 6/5 và 4/3 "không thật": thể đảo của hợp âm 7 có quãng 9 (tr. 68, 70)
::scan kirnberger #115 | Hợp âm 4/2: nghịch âm ở bass đi xuống một bậc (tr. 71)

## 4. Nốt treo [^kirnberger-1774, tr. 71 – 80]
- Nốt treo gồm quãng 2, 4, 6, 7, 9 đứng ở phách mạnh thay cho thuận âm thấp hơn nó một bậc, rồi đi xuống thuận âm ấy: quãng 2 thay đồng âm, quãng 4 thay quãng 3, quãng 6 thay quãng 5, quãng 7 thay quãng 6, quãng 9 thay quãng 8. Nốt treo luôn nằm lại từ phách nhẹ trước (Bảng III).
- Hai nốt treo chính là **quãng 4 và quãng 9**. Các nốt treo khác sinh ra từ chúng qua việc đảo (Bảng IV).
- **Tác dụng.** Nốt treo "đan" các ô và các phần của ô vào nhau, nên các hợp âm nối chặt hơn. Ông so sánh: không có nó, tiến hành hoà âm sẽ như **câu thơ mà mỗi từ là một chân thơ**, thứ thơ mà ai cũng thấy dở; vì thế luật thơ đòi đặt chỗ ngắt chân vào giữa từ. Ngoài ra nốt treo còn giữ tai trong trạng thái bị kích thích, có thể gây bất an khi cần. Như vậy nó phục vụ cả nhịp đi đều đặn lẫn sức biểu cảm.
- Quãng 9 mạnh hơn quãng 4. Quãng 9 nghịch mạnh với quãng 8, còn quãng 4 chỉ nghịch vì nó phá cảm giác hợp âm ba.
- Chú thích 38 nói đây là cách thật để hiểu chỗ khác nhau giữa quãng 4 thuận và quãng 4 nghịch: "điều đã bị tranh cãi rất nhiều". Khi đang ở giọng C, tai luôn mang cảm giác C – E – G. F ở bè trên là quãng 4 nghịch đứng thay quãng 3. Nhưng trên bass G (thể đảo 2 của hợp âm chủ), quãng 4 C chẳng có gì nghịch.
- Nốt treo vào ở phách mạnh và giải quyết ở phách nhẹ. Quãng 7 chính yếu thì phần lớn ngược lại: vào ở phách nhẹ, giải quyết ở phách mạnh.
::scan kirnberger #116,#117,#118 | Gần như mọi cách chuẩn bị quãng 4 (tr. 73)
::scan kirnberger #119 | Các cách chuẩn bị quãng 9 (tr. 74)
- Quãng 8 không nên dùng để chuẩn bị quãng 9, vì khi giải quyết sẽ thành quãng 8 liền.
::scan kirnberger #121 | Quãng 9 chuẩn bị bằng quãng 8: quãng 8 liền (tr. 75)
- Chú thích 40 nhận xét về một chỗ chưa hoàn hảo của cách ký số: cùng một khoảng cách với bass mà lúc ghi 2, lúc ghi 9, tuỳ bass là âm gốc hay đã đảo.
::scan kirnberger #120 | Cùng âm f, cùng khoảng cách: ô 2 ghi 2, ô 3 ghi 9 (chú thích 40, tr. 74)
::scan kirnberger #122 | Quãng 4 qua thể đảo thành quãng 2, quãng 7; quãng 9 thành quãng 7 (tr. 75)
- Quãng 4 có thể đảo xuống bass. Khi ấy nghịch âm nằm ở bass và phải đi xuống. Quãng 9 thì không đảo như vậy được.
::scan kirnberger #123 | Quãng 9 không đảo xuống bass được (tr. 76)

### Giải quyết trên bass khác [^kirnberger-1774, tr. 76 – 78]
- Bass có thể đi trước khi nốt treo giải quyết, miễn là âm giải quyết thuận với bass mới. Khi đó cần tránh quãng 5 ẩn.
::scan kirnberger #124,#125 | Quãng 4 giải quyết trên bass mới; quãng 5 ẩn cần tránh (tr. 76)
- Quãng 4 thành quãng 8 khi bass lên quãng 3, thành quãng 6 khi bass lên quãng 5 hay xuống quãng 4. Quãng 9 thành quãng 6 khi bass lên quãng 3, thành quãng 3 khi bass xuống quãng 3, và thành quãng 5 khi bass lên quãng 4 (trường hợp hiếm).
::scan kirnberger #126,#127 | Quãng 9 giải quyết trên bass mới; khi đó chuẩn bị bằng quãng 8 lại được (tr. 77)
::scan kirnberger #128 | Quãng 9 giải quyết muộn, ở phách mạnh ô sau (tr. 78)
- Quãng 4 tăng (quãng 8 của gốc trong hợp âm ba giảm, tức quãng 4 tăng của quãng 5) vẫn đi xuống. Chú thích 41: nghịch âm tăng bình thường đi lên; lý do được giải thích ở phần chuyển giọng đột ngột.

### Quãng 7 treo hay quãng 7 chính yếu [^kirnberger-1774, tr. 78 – 80]
- Quãng 7 chính yếu phần lớn rơi vào phách nhẹ, còn quãng 7 treo thì không bao giờ.
- Quãng 7 treo không đi cùng quãng 5, vì khi giải quyết sẽ sinh một nghịch âm mới trong hợp âm 6/5.
- Quãng 7 chính yếu không giải quyết trên cùng bass được: đi xuống thì không hợp với phần hoà âm còn lại, chỉ thành một nốt lướt (a).
::scan kirnberger #129 | Quãng 7 chính yếu đi xuống trên cùng bass chỉ là nốt lướt (tr. 79)
::scan kirnberger #130,#131 | Quãng 7 "không thật" từ quãng 9 giải quyết hợp trên cùng bass (tr. 79)
- Sau quãng 7 ngẫu nhiên, bass lên một bậc. Sau quãng 7 chính yếu, bass lên quãng 4 hay xuống quãng 5. Quãng 7 lớn và quãng 7 nhỏ có thể là chính yếu hoặc nốt treo; quãng 7 giảm thì luôn là nghịch âm ngẫu nhiên.

## Đọc thêm
- Hợp âm 7 giảm: [[hop-am-bay-giam]]. Cách xử lý tự do các luật này: [[loi-viet-tu-do-kirnberger]].
`,
  },
  {
    slug: 'loi-viet-tu-do-kirnberger',
    title: 'Lối viết nghiêm và lối viết tự do (Kirnberger, Abschnitt 5)',
    category: 'harmony',
    aliases: ['strenge Schreibart', 'freye Schreibart', 'galante Schreibart', 'lối viết galant Kirnberger', 'xử lý tự do nghịch âm', 'nốt lướt không đều Kirnberger'],
    summary: 'Abschnitt 5 (tr. 80 – 90): định nghĩa lối viết nghiêm (nhạc nhà thờ, bước đi trang nghiêm) và lối viết nhẹ hay "galant" (sân khấu, hoà nhạc, bước đi duyên dáng); sáu chỗ lối tự do lệch khỏi luật; các cách xử lý tự do hợp âm 7 (giải quyết ở bè khác, đi qua các thể đảo, bỏ qua giải quyết, quãng 7 nằm trên bass lướt, không chuẩn bị); và hợp âm 7 giảm.',
    refs: [KIRNBERGER_SRC],
    body: `
Các luật ở Abschnitt 4 là bắt buộc trong **lối viết nghiêm**. Abschnitt 5, *Von der freyen Behandlung der dißonirenden Accorde in der leichtern Schreibart*, liệt kê những chỗ mà "những nhà hoà âm giỏi nhất, đáng tin nhất" tự cho phép mình lệch luật khi viết ở **lối tự do**.

## 1. Hai lối viết [^kirnberger-1774, tr. 80]
| | Lối nghiêm (*strenge Schreibart*) | Lối nhẹ, tự do (*leichtere, freye Schreibart*) |
|---|---|---|
| Hợp âm | mỗi hợp âm, và gần như mỗi âm của bè hát, được đánh có trọng lượng | "nhảy qua" vài hợp âm, nên chúng nhẹ hơn |
| Trang trí | ít trang trí, ít nốt lướt | nhiều nốt lướt xen vào, coi như trang trí cho âm chính |
| Hình ảnh | dáng đi trang nghiêm, bước nào cũng đặt nặng, không có động tác phụ | dáng đi tự do, duyên dáng; trước khi đặt chân lại có những xoay, những nhảy |
| Chỗ dùng | nhạc nhà thờ, nội dung nghiêm và trang trọng | sân khấu và hoà nhạc, mục đích làm vui tai: "lối galant" |

Lối thứ hai được phép có nhiều "chỗ phóng túng duyên dáng" và lệch luật theo nhiều cách. So sánh: [[luoc-do-galant]].

## 2. Sáu chỗ lệch chung [^kirnberger-1774, tr. 81 – 82]
1. Nghịch âm vào mà không chuẩn bị, bỏ qua giải quyết, hoặc giải quyết ở một bè khác.
2. Nghịch âm kéo dài hơn thuận âm đã chuẩn bị nó. Khi đó không nối âm mà đánh lại nghịch âm ở phách mạnh.
3. Lặp lại nghịch âm.
4. Nốt lướt "không đều" xuất hiện nhiều. Chú thích 42 định nghĩa: lướt **không đều** là khi nốt thứ hai của phách thuộc hoà âm chứ không phải nốt đầu; lướt **đều** là ngược lại.
5. Tiến hành qua quãng tăng, được gọi là "tiến hành sai". Chú thích 43 cho biết người xưa cấm cả bước nhảy quãng 6 lớn; nay cả lối nghiêm cũng không giữ lệnh cấm đó, trừ khi ca sĩ không thể hát trúng.
6. Trong lối rất nghiêm, ngay cả 6/4 thuận cũng bị nghi ngại. Nó chỉ được dùng khi theo sau là hợp âm 5/4 trên cùng bass, và sau 6/4 thuận không được đi vào hợp âm ba trên bass cao hơn hay thấp hơn một cung.
::scan kirnberger #132 | 6/4 thuận trong lối rất nghiêm: theo sau là 5/4 trên cùng bass (tr. 82)
::scan kirnberger #133 | Sai trong lối nghiêm: sau 6/4 thuận vào hợp âm ba trên bass cách một cung (tr. 82)

## 3. Xử lý tự do hợp âm 7 chính yếu [^kirnberger-1774, tr. 82 – 88]
1. **Giải quyết ở bè khác.** Bass "trao đổi" lấy quãng 7 ở nửa sau ô rồi cho nó đi xuống, nên việc giải quyết chuyển từ bè trên xuống bè dưới. Các thể đảo cũng làm được như vậy.
::scan kirnberger #134 | Bass lấy quãng 7 và giải quyết nó (tr. 83)
::scan kirnberger #135 | a – d việc giải quyết do bè khác đảm nhận ở các thể đảo (tr. 83)
2. **Đi qua mọi thể đảo** trong lúc hợp âm 7 còn nằm.
::scan kirnberger #136 | e, f đi qua các thể đảo của hợp âm 7 (tr. 84)
   - Chỉ nghịch âm chính yếu mới chuyển sang bè khác được, nốt treo thì không. Lý do: nốt treo phải nằm sát âm mà nó thay chỗ, còn quãng 7 chỉ có nhiệm vụ xác định giọng nên đặt cao hay thấp đều được. Quãng 4 mà ta thấy "trao" giữa các bè chính là quãng 4 của thể đảo 3 hợp âm 7.
::scan kirnberger #137 | Quãng 4 được trao giữa các bè: quãng 4 của hợp âm 4/2 (tr. 84)
3. **Bỏ qua giải quyết.** Bỏ hợp âm thuận đáng lẽ dùng để giải quyết, đi thẳng vào hợp âm nghịch tiếp theo, vốn được hợp âm bị bỏ ấy chuẩn bị.
::scan kirnberger #138,#139 | Bỏ hợp âm giải quyết: hai hợp âm nghịch liền nhau (tr. 85)
4. **Quãng 7 nằm trên bass lướt.** Khi đi bậc từ hợp âm ba sang hợp âm 6 hay ngược lại, quãng 7 nằm lại trên nốt bass lướt. Lối tự do cho nó nằm cả ô. Bass lướt dài dưới một hoà âm đứng yên thì có nhiều nghịch âm không giải quyết.
::scan kirnberger #140,#141 | Quãng 7 nằm trên nốt bass lướt, rồi nằm cả ô (tr. 86)
::scan kirnberger #142 | Bass lướt dài dưới hoà âm đứng: nghịch âm không giải quyết (tr. 87)
   - Viết bốn bè thì không thêm quãng 5 vào hợp âm 7 này, vì dễ sinh quãng 5 liền.
5. **Cách tương tự với thể đảo 1.** Chú thích 44 nói từ cách xử lý này mà có lối **kết nửa** quen thuộc của nhà soạn Pháp qua *accord de la sixte ajoutée* (xem [[cau-va-ket-kirnberger]]).
::scan kirnberger #143 | Xử lý tự do hợp âm 6/5 (tr. 87)
6. **Nghịch âm ở bè trên khi bass đứng**, xử lý như nốt lướt dù kéo dài.
::scan kirnberger #144,#145 | Nghịch âm ở bè trên trên bass đứng; quãng 7 trên âm giữa át và thể đảo 1 (tr. 88)

## 4. Quãng 7 không chuẩn bị [^kirnberger-1774, tr. 88 – 90]
::scan kirnberger #146 | Ba trường hợp quãng 7 không chuẩn bị (tr. 89)
- Ba trường hợp được biện hộ như sau. Thứ nhất, âm gốc đã nằm sẵn như quãng 5 của hợp âm trước. Thứ hai, chính quãng 7 là một nốt lướt. Thứ ba, quãng 5 là nốt lướt.
- Từ đó có những chuỗi hai hợp âm nghịch liền nhau, nghe sẽ quá cứng nếu viết ở lối nghiêm.
::scan kirnberger #147,#148 | Cùng một tiến hành viết ở lối nghiêm, rồi ở lối tự do (tr. 89 – 90)
- **Hợp âm 7 giảm** sinh ra từ thể đảo 1 của hợp âm 7 có quãng 9 thứ treo. Âm gốc thật của nó là át. Hợp âm này vào tự do được ở mọi chỗ và mọi thể đảo. Ba quãng 3 nhỏ chồng lên nhau khiến nó "có gì đó đặc biệt". Nó là nền của mọi tiến hành enharmonic, bàn ở Abschnitt 8 (xem [[chuyen-giong-xa-kirnberger]] và [[hop-am-bay-giam]]).
::scan kirnberger #149,#150 | Hợp âm 7 giảm sinh từ hợp âm 7 có quãng 9 thứ treo, và các thể đảo (tr. 90)
`,
  },
]
