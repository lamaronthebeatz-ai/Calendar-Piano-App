import type { Article } from '../wiki'

/** Kirnberger, Phần II — Abtheilung 1 (1776): Abschnitt 1 – 4. Ví dụ cắt từ bản quét, sách `kirnberger2` (#n chạy liền qua ba tập). */
export const KIRNBERGER2_SRC: [string, string] = ['J. Ph. Kirnberger, Die Kunst des reinen Satzes in der Musik, Phần II, 3 tập (Berlin & Königsberg: Decker & Hartung, 1776 – 1779) — bản quét Internet Archive', 'https://archive.org/details/diekunstdesreine02kirn']

export const kirnbergerC: Article[] = [
  {
    slug: 'dat-bass-cho-giai-dieu-kirnberger',
    title: 'Đặt bass cho một giai điệu: bốn cách và 26 bass (Kirnberger, Phần II, Abschnitt 1)',
    category: 'harmony',
    also: ['composition'],
    aliases: ['26 bass Ach Gott und Herr', 'bốn cách đệm hoà âm Kirnberger', 'Kirnberger Phần II', 'âm đứng trong giai điệu', 'Telemann Choralbuch'],
    summary: 'Phần II, tập 1 (1776), tr. 1 – 40: viết sạch là điều kiện cần nhưng là "công trạng nhỏ nhất"; bốn cách đặt bass cho một cantus firmus (chỉ I – IV – V, thêm hợp âm các bậc khác, chèn hợp âm át của giọng gần, chuỗi át và enharmonic); luật nối hợp âm ba; bass phải hợp với ý của lời; 26 bass cho chorale "Ach Gott und Herr"; giai điệu đứng một âm; chê cuốn chorale của Telemann.',
    refs: [KIRNBERGER2_SRC],
    body: `
Phần II của *Die Kunst des reinen Satzes* in thành ba tập: tập 1 năm 1776, tập 2 năm 1777, tập 3 năm 1779. Phần I (1774) dạy viết **sạch**; Phần II bàn cái **đẹp** và **sức biểu cảm**. Bài mở đầu loạt Phần II là [[he-thong-kirnberger]].

## 1. Lời tựa và dẫn nhập [^kirnberger-1776, Vorrede; tr. 1 – 2]
- Kirnberger hứa in Phần II ngay sau Phần I, nhưng "những công việc cần thiết khác" làm chậm. Ông in tập 1 trước để người đọc khỏi nghĩ phần này không bao giờ ra. Sau đối âm kép, ông định bàn các loại và hình thức bản nhạc, nhất là "tính cách thật" của các giai điệu vũ khúc. Phần đó **không có** trong ba tập đã in.
- Về những người phản đối Phần I, ông viết: ông "ít bận tâm", và chỉ mong họ có thêm kinh nghiệm và một đôi tai tinh hơn.
- Dẫn nhập: giai điệu "không phải phát minh của nghệ thuật mà là biểu hiện của tự nhiên" nơi con người nhạy cảm. Người ta đã hát rất lâu trước khi có âm giai. Nghệ thuật chỉ nâng giai điệu tự nhiên lên và tìm luật trong bản chất sự vật. Âm nhạc mới khác âm nhạc Hy Lạp ở chỗ nhiều giai điệu vang cùng lúc, nên cần một phương tiện cho sự đa dạng trong thống nhất. Phương tiện ấy là **đối âm kép**, đề tài của tập 2.

## 2. Viết sạch chưa đủ [^kirnberger-1776, tr. 3 – 5]
- Một bản nhạc sạch tối đa vẫn có thể rất tệ: cứng, khó hát, đơn điệu, chán, "kiểu cổ lỗ", không có sức và không biểu cảm. Viết sạch là cần, nhưng là "công trạng nhỏ nhất". Ông so với hùng biện: ngữ pháp là điều kiện đầu tiên, nhưng diễn đạt thật đúng mà chẳng có gì quan trọng để nói thì là "nghệ thuật vô ích".
- Nhiều người cho rằng luật hoà âm "kiểu trường lớp", nhất là đối âm kép, chỉ giúp viết sạch. Abschnitt 1 muốn chứng minh điều ngược lại: một bass có ký số đặt dưới cantus firmus vừa phải sạch, vừa phải hát trôi cùng nó, và từ đó phải rút ra được hai bè giữa tốt.
::scan kirnberger2 #1 | Âm giai C đi lên làm giai điệu; bass chỉ dùng hợp âm I, V, IV

## 3. Bốn cách đặt bass [^kirnberger-1776, tr. 5 – 20]
1. **Chỉ ba hợp âm ba**: chủ, át trên (*Oberdominante*) và át dưới (*Unterdominante*).
2. **Thêm hợp âm ba của các bậc khác** (bậc 2, 3, 6 và hợp âm giảm bậc 7).
3. **Chèn hợp âm át của những giọng có thể chuyển tới.**
4. **Chuỗi hai đến bốn hợp âm át**, chuyển enharmonic sang giọng xa.

### Cách 1: ba hợp âm
- Chỉ ba hợp âm thì đơn điệu. Cứu bằng thể đảo, và bằng cách cho cùng một âm giai điệu những hợp âm khác nhau: âm e lặp lại, lần đầu mang hoà âm C, lần sau mang hoà âm F.
::scan kirnberger2 #2 | Mỗi âm của âm giai nhận được những bass nào khi chỉ có I, IV, V
- V → IV (G → F) nghe cứng: hai quãng 3 lớn đi liền, và đối nghịch chéo tritone f – h. Chỉ dùng được khi có chỗ ngắt ở giữa, hoặc ở thể đảo. IV → V cũng chỉ hết cứng khi dùng thể đảo.
::scan kirnberger2 #3 | V → IV và IV → V: chỗ cứng và cách chữa bằng thể đảo
- Ông viết: lối chỉ dùng ba hợp âm và không chuyển giọng là "loại sáng tác thấp nhất", hợp với musette, vũ khúc nông dân, bài hát đường phố. Ông chê cả những aria và hợp xướng opera "theo thị hiếu Ý mới nhất" chuyển giọng mà ở giọng mới vẫn chỉ có ba hợp âm.
::scan kirnberger2 #4,#5,#6,#7 | Chorale chỉ dùng hợp âm của giọng chủ
::scan kirnberger2 #11,#12,#13,#14 | Cùng bass ấy viết thành đối âm hoa mỹ: các bè đi ngược nhau nhiều hơn, nhưng hoà âm gốc vẫn quá đều
- Ông dặn thêm: đừng vô cớ đặt nốt dài ở phách nhẹ ngay sau nốt ngắn ở phách mạnh, trừ khi bè khác đang chuyển động.

### Cách 2: thêm hợp âm các bậc khác
Ông cho một loạt luật nối hợp âm ba [^kirnberger-1776, tr. 12 – 16]:
- I → II được; II về I thì phải qua V, trừ khi dùng thể đảo. VI → V tốt.
- I → III không đi thẳng mà qua VI hay V; III → I đi cách nào cũng được. I → VI được; VI → I thì I ở thể đảo hay hơn.
- Hợp âm giảm bậc 7 chỉ tới từ VI, IV hay II, và về I chỉ qua III.
- Bass đi lên quãng 2 chỉ hay khi từ hợp âm trưởng sang thứ (C → d, G → a), từ thứ sang giảm (a → h), hay ở giọng thứ từ V lên VI. Các bước khác cần hợp âm trung gian.
::scan kirnberger2 #16,#17,#18,#19 | Nối hợp âm ba: II về I qua V; VI → V; I → III phải qua trung gian
::scan kirnberger2 #27,#28 | Bass mới cho cùng chorale: "sống hơn nhiều"

### Cách 3: hợp âm át của giọng gần
- Ở C dur, chèn A dur trước d, H dur trước e, D dur trước G, E dur trước a. Bass nghe "lạ" hơn và gây chú ý.
::scan kirnberger2 #29,#30,#31,#32 | Chèn hợp âm át của các giọng gần; bass dưới cùng "gây ấn tượng" hơn
- Ông nói rõ: cách này chỉ đúng **nơi biểu cảm đòi**. Nếu dưới giai điệu là lời "Herzlich lieb hab' ich dich, o Herr!" (con yêu Ngài tha thiết, lạy Chúa) thì bass dữ dội ấy đặt sai chỗ; nếu lời là "O Ewigkeit, du Donnerwort!" (hỡi vĩnh hằng, lời sấm sét) thì đúng chỗ. Theo ông, đó là bằng chứng hoà âm làm được bao nhiêu cho biểu cảm, và việc "chỉ gán biểu cảm cho giai điệu" là phi lý [^kirnberger-1776, tr. 18].
::scan kirnberger2 #35 | Ba bass cho một giai điệu; bass a là tốt nhất

### Cách 4 và bốn lời dặn [^kirnberger-1776, tr. 20 – 21]
- Chuyển giọng đột ngột và enharmonic dành cho những cảm xúc mãnh liệt nhất; người viết phải là bậc thầy hoà âm (xem [[chuyen-giong-xa-kirnberger]]).
- Lời dặn:
  1. Mỗi bass phải đồng nhất: không lúc đơn sơ lúc enharmonic, lúc đứng lâu lúc đổi dồn, trừ khi lời đổi cảm xúc đột ngột. Ông so các kiểu đệm với vật liệu xây nhà: đá khối, đá vôi, gỗ, chọn theo tính cách công trình.
  2. Hoà âm theo cảm xúc chung của bản: đơn giản khi biểu cảm yên; khéo hơn khi nhiều cảm xúc; "gây sửng sốt" khi biểu cảm mãnh liệt nhất.
  3. Bass phải để mọi bè giữa có một giai điệu hát được.
  4. Kết đúng chỗ: đừng kết ở nơi ý của lời chưa cho nghỉ, đừng để người nghe chờ ở nơi câu đã xong.

## 4. Hai mươi sáu bass cho một chorale [^kirnberger-1776, tr. 22 – 30]
Kirnberger viết **26 bass** cho cùng giai điệu chorale "Ach Gott und Herr, wie groß und schwer sind mein begangne Sünden" (lạy Chúa, tội con đã phạm lớn và nặng biết bao), giọng B dur.
::scan kirnberger2 #36,#37,#38,#39 | 26 bass cho "Ach Gott und Herr", phần đầu
::scan kirnberger2 #40,#41,#42,#43 | 26 bass cho "Ach Gott und Herr", phần cuối
- Bass 1 có hoà âm tự nhiên nhất, nhưng không xét chỗ ngắt của lời: chữ "schwer" ở ô 4 không nên kết yên; nơi nên nghỉ là "Sünden" ở ô 7 – 8.
- Bass 2 ngắt tốt hơn: sau ô 2 và ô 4 người nghe còn chờ tiếp.
- Bass 3 đặt một hợp âm át lạ ở ô 2, làm giọng B dur "lung lay", nên gây chú ý hơn.
- Bass 4 đặt hợp âm nghịch đúng chỗ giai điệu có dấu hiệu kết, nên huỷ chỗ ngắt; hợp âm 2 ở ô 3 nối chặt, hợp với "wie groß und schwer".
- Các bass sau dùng hoà âm ngày càng lạ, bất ngờ, để vẽ "tính cách của người tội lỗi ăn năn". Bass 14 đi song song với giai điệu (đôi khi cần, để nhấn từ chính); bass 16, 18 đi ngược; bass 20 mô phỏng giai điệu theo lối canon.
- Ông kết: 26 bass vẫn chưa cạn; mỗi bass lại nhận ít nhất chừng ấy bè trên khác nhau, và mỗi bè lại biến hoá vô số cách bằng đối âm hoa mỹ — "giàu có biết bao!"

## 5. Giai điệu đứng một âm [^kirnberger-1776, tr. 31 – 40]
- Khi giai điệu đứng yên hay lặp một âm, bass và hoà âm phải gánh cả biểu cảm. Nhà soạn không rời chỗ, chỉ đổi qua lại một hai hợp âm, thì giai điệu cứng ấy thành "tiếng rú thật sự"; hoà âm đổi khéo thì cho nó sức hấp dẫn.
- Luật: nhìn âm giai điệu sắp tới để chọn hoà âm dẫn tới đó; hợp âm nghịch thì âm đứng phải nằm trong hợp âm giải quyết, nên chỉ đặt ở phách cuối của âm đứng; đừng đặt ở phách mạnh cùng hợp âm của phách nhẹ ngay trước; không thể đảo nào được nhân đôi dẫn âm hay nghịch âm.
::scan kirnberger2 #44,#45,#46,#47 | Hoà âm cho một âm đứng trong giai điệu
- Câu đầu "Ein feste Burg ist unser Gott" mạnh hơn khi **không** đổi hoà âm ở phách nhẹ. Đó là một tự do trái lối viết sạch, chỉ tốt khi làm tăng biểu cảm.
- Bè giữa cũng không được giữ hay lặp âm quá nhiều: "bè giữa trong chorale của Bach già có giai điệu đến mức có thể làm bè chính". Bass giữ âm lâu (orgelpunkt) thì được, như nền của một "giàn giáo" hoà âm.
- Trong lối nhà thờ, đổi hoà âm thưa mạnh hơn đổi dồn. Ông lấy làm mẫu hợp xướng đầu trong nhạc của Händel cho lễ đăng quang vua Anh.
- Cùng một giai điệu, mỗi bass khác nhau làm nó thành yên, vui, buồn hay "tuyệt vọng tột cùng"; người học phải chọn bằng cảm nhận. Giai điệu đẹp nhất cũng bị hoà âm nhạt, sai làm hỏng, và ông viết: ai có cuốn chorale của Telemann sẽ tin điều đó [^kirnberger-1776, tr. 40].

## Đối chiếu
- Hoà âm cho chorale theo Kirnberger Phần I: [[doi-am-don-kirnberger]], [[doi-am-hoa-my-kirnberger]].
- Chorale trong lịch sử: [[chorale-va-chorale-prelude]].
`,
  },
  {
    slug: 'dieu-thuc-va-giong-kirnberger',
    title: 'Điệu thức nhà thờ và tính cách các giọng (Kirnberger, Phần II, Abschnitt 2)',
    category: 'harmony',
    also: ['scales'],
    aliases: ['điệu thức nhà thờ Kirnberger', 'Printz Buttstett tính cách điệu thức', 'ba lớp giọng Kirnberger', 'Mora mora Ifigenia', 'Clavierübung III điệu thức', 'Ton và Tonart'],
    summary: 'Phần II, tập 1, tr. 41 – 76: ba giống của người Hy Lạp; sáu điệu thức nhà thờ, đích và phó; vì sao vẫn phải học chúng; chorale mẫu từng điệu và các bài thánh ca giáo lý của Bach; tính cách điệu thức theo Printz, Buttstett và theo vị trí nửa cung; kết và chuyển giọng trong điệu cổ; hai chorale của Bach; 24 giọng, "Ton" và "Tonart"; dur, moll và chuỗi bồi âm; ba lớp giọng trưởng, giọng thứ theo chỉnh âm của Kirnberger.',
    refs: [KIRNBERGER2_SRC],
    body: `
Sau khi bàn hoà âm, Kirnberger đi tới bước đầu tiên của người viết giai điệu có biểu cảm: **chọn điệu thức và giọng**. Đối chiếu khái niệm chung ở [[dieu-thuc]] và chỉnh âm của ông ở [[thang-am-va-chinh-am-kirnberger]].

## 1. Điệu thức của người xưa [^kirnberger-1776, tr. 41 – 47]
- Người Hy Lạp, theo các tài liệu, có ba giống: diatonic, chromatic, enharmonic. Hai giống sau đã mất từ nhiều thế kỷ; ít nhất nghìn năm nay chỉ còn âm giai diatonic, và hệ 12 âm hiện nay "chỉ là nhiều âm giai diatonic lồng vào nhau".
- Nhạc nhà thờ xưa chỉ dùng các âm của âm giai gốc C D E F G A H. Nhiều điệu không có dẫn âm, nên ca sĩ có lẽ tự nâng âm ở chỗ kết, rồi dần dần các âm cis, dis, fis, gis được ghi vào.
::scan kirnberger2 #66,#67 | Ghi theo điệu (dorisch, aeolisch) và cách ca sĩ có lẽ đã hát ở chỗ kết
- Kirnberger đánh số theo thứ tự riêng: 1 ionisch (C), 2 dorisch (D), 3 phrygisch (E), 4 lydisch (F), 5 mixolydisch (G), 6 aeolisch (A). Ông ghi chú rằng người xưa đếm khác (dorisch là 1) và có người gọi tên ngược nhau.
- **Đích** (*authentisch*) đi từ chủ âm lên quãng 8; **phó** (*plagalisch*) đi từ quãng 4 dưới chủ lên quãng 5 trên. Ông giải thích nguồn gốc bằng lối hát đối đáp hai dàn (*Antiphona*): dàn thứ hai phải bắt đầu và kết khác nhưng giữ cùng vị trí nửa cung.
::scan kirnberger2 #68,#69 | Dorisch đích và dorisch phó
::scan kirnberger2 #70,#71,#72,#73,#74 | Bảng mười hai điệu, đích và phó
- Ví dụ: chorale "Jesus Christus unser Heiland" hoàn toàn dorisch đích; "Christ lag in Todesbanden" dorisch phó.

## 2. Vì sao vẫn học điệu cổ [^kirnberger-1776, tr. 47 – 50]
- Ngày nay chỉ còn ionisch (mẫu giọng trưởng) và aeolisch (mẫu giọng thứ). Nhưng điệu cổ cần cho fuga, và có ưu điểm mà lối mới thiếu: đa dạng hoà âm và chuyển giọng hơn, không chỉ I, IV, V.
::scan kirnberger2 #75,#76,#77,#78 | "Ach Gott, vom Himmel sieh darein": hoà âm theo điệu của nó, và như vài nhà soạn mới đặt
- Ông viết phải không có chút cảm xúc nào mới không thấy cách thứ nhất "biểu cảm, tuyệt vời" còn cách thứ hai "cực nhạt".
- "Nhà soạn tinh tế nhất trong các nhà soạn mới, J. S. Bach" coi lối viết theo điệu nhà thờ là cần. Kirnberger kể các bài thánh ca giáo lý trong *Clavierübung* phần III kèm số trang bản in: "Dies sind die heilgen zehn Gebot" (mixolydisch), "Wir glauben all an einen Gott" (dorisch), "Vater unser im Himmelreich" (dorisch), "Christ unser Herr zum Jordan kam" (dorisch), "Aus tiefer Noth" (phrygisch)…

## 3. Tính cách của điệu thức [^kirnberger-1776, tr. 50 – 56]
- Ông dẫn hai bảng của người đi trước. **Printz**: ionisch vui, tươi; dorisch điều độ, sùng kính; phrygisch rất buồn; lydisch cứng, không thân thiện; mixolydisch vui, hơi điều độ; aeolisch dịu dàng, hơi buồn. **Buttstett** cho cả đích và phó (vd. hypophrygisch "ai oán, nức nở").
- Rồi ông viết: "tôi để các định tính ấy đó", và chỉ khẳng định điều ông dám chắc: tính cách đến từ **vị trí nửa cung**. Quãng cùng cỡ (quãng 3, 4, 5) gây cảm xúc khác nhau tuỳ các quãng 2 bên trong, và tuỳ hoà âm bên dưới.
- Ví dụ: ở lydisch âm chủ không có quãng 4 đúng, nên đó là điệu "khó chịu nhất"; ở dorisch, f – h là quãng 4 xấu.
::scan kirnberger2 #79 | Cùng một giai điệu: dễ nghe ở ionisch, cứng ở dorisch
- Dấu hiệu từng điệu: dorisch có quãng 6 lớn trên chủ; aeolisch quãng 6 nhỏ; phrygisch quãng 2 nhỏ; mixolydisch quãng 7 nhỏ; ionisch quãng 7 lớn.
::scan kirnberger2 #80,#81,#82 | Chorale mẫu dorisch: "Jesus Christus unser Heiland", "Durch Adams Fall ist ganz verderbt"
::scan kirnberger2 #83,#84,#85 | Chorale mẫu phrygisch: "Erbarm dich mein, o Herre Gott", "Herzlich thut mich verlangen"
::scan kirnberger2 #86,#87 | Chorale mẫu mixolydisch: "Komm Gott Schöpfer, Heiliger Geist", "Gelobet seyst du, Jesu Christ"
::scan kirnberger2 #88,#89,#90 | Chorale mẫu aeolisch: "Allein zu dir, Herr Jesu Christ", "Ich ruf zu dir, Herr Jesu Christ"
::scan kirnberger2 #91,#92,#93 | Chorale mẫu ionisch: "Vom Himmel hoch da komm ich her", "Freu dich sehr, o meine Seele"

## 4. Viết trong điệu cổ: kết và chuyển giọng [^kirnberger-1776, tr. 57 – 66]
- Lời khuyên: giai điệu chính và bass tránh âm ngoài âm giai; bè giữa được dùng để tránh quãng cấm; dẫn âm cần ở mọi kết bằng hợp âm át.
- Ionisch, dorisch, lydisch, aeolisch kết bằng hợp âm át trên; phrygisch và mixolydisch kết bằng hợp âm át dưới (mixolydisch vì át của nó không có quãng 3 lớn trong âm giai).
::scan kirnberger2 #94,#95,#96,#97 | Kết của từng điệu; nửa kết; kết với quãng 3 lớn trên chủ
::scan kirnberger2 #98,#99,#100,#101,#102 | Bảng các giọng có thể chuyển tới từ mỗi điệu; nốt đen là chuyển lạ, chỉ dùng trong bản dài
- Cùng một giai điệu: ở dorisch "trang trọng, xứng đáng hơn", ở aeolisch "mềm, dịu dàng hơn".
::scan kirnberger2 #103,#104 | Một giai điệu ở dorisch và ở aeolisch
::scan kirnberger2 #105,#106 | Lối nghiêm nhất: chorale "Komm Gott Schöpfer" của J. S. Bach, mixolydisch
::scan kirnberger2 #107,#108,#109,#110,#111,#112 | Lối trôi hơn, quãng 6 và 7 lúc lớn lúc nhỏ: "Das alte Jahr vergangen ist" của J. S. Bach
- Ông than: ở các xứ Tin lành, điệu cổ bị bỏ bê, và nhạc nhà thờ sa sút đến mức khó phân biệt với nhạc sân khấu. Ông kể những bậc thầy có phẩm cách nhà thờ: Palestrina, Leo, Lotti, F. Gasparini, Frescobaldi, Fux, Händel, J. S. Bach, Froberger, Zelenka. Bỏ điệu cổ kéo theo sự suy tàn của fuga: "hiếm khi còn thấy một fuga đúng luật" [^kirnberger-1776, tr. 66 – 67].

## 5. Giọng của âm nhạc mới [^kirnberger-1776, tr. 67 – 76]
- 12 âm gốc, mỗi âm hai *Tonart* (dur, moll). Ông lưu ý cách nói đúng: 12 *Töne*, mỗi *Ton* hai *Tonarten*, chứ không phải "24 *Töne*".
- Giọng thứ đi lên có quãng 6 và 7 lớn, đi xuống có quãng 6 và 7 nhỏ. Từ "note sensible" của người Pháp cho dẫn âm, theo ông, "rất hay".
- **Dur** tự nhiên hơn: chuỗi bồi âm cho sẵn hợp âm trưởng, nên giọng trưởng hợp cảm xúc vui. **Moll** không có gốc tự nhiên như thế, tai phải gắng hơn, nên hợp cảm xúc bất an, dịu dàng, buồn, do dự. Rõ nhất ở aria đổi cảm xúc: phần vui ở dur, phần buồn ở moll.
- Mỗi giọng trưởng khác nhau, mỗi giọng thứ khác nhau, vì Kirnberger **không** dùng bình quân. Ông dẫn hợp xướng "Mora, mora, Ifigenia" trong opera *Ifigenia in Aulide* của Graun, viết ở Es dur: chuyển sang C hay G dur thì mất nhiều sức. Ông cũng dẫn bản đàn phím *Xenophon* của C. P. E. Bach, và thêm: những ai "mãi đòi bình quân" hãy học từ hai ví dụ này.
- **Ba lớp giọng trưởng** theo độ thuần của quãng 3 trên chủ: lớp I C, D, F, G (quãng 3 thuần 4 : 5); lớp II E, Fis, A, H; lớp III Des, Es, As, B (quãng 3 Pythagore 64 : 81). Giọng thứ cũng ba lớp; lớp III (c, f, g, b moll) là "buồn nhất". Giọng lớp I thuần nhất nên với tai đã luyện lại dễ nhạt hơn lớp II, III.
::scan kirnberger2 #113,#114 | Bảng A: mỗi giọng, năm giọng gần và hợp âm át của chúng, đánh dấu lớp I, II, III
::scan kirnberger2 #115 | Bảng B: mỗi giọng có bao nhiêu giọng gần thuộc mỗi lớp

## Ghi chú của người biên soạn
- Bảng tính cách điệu thức của Printz và Buttstett là trích dẫn trong sách của Kirnberger; người biên soạn chưa đối chiếu với nguyên bản của hai tác giả ấy.
- Tính cách của giọng ở đây gắn với chỉnh âm Kirnberger. Trên đàn bình quân, các giọng cùng loại có cùng tỉ lệ quãng (xem [[luat-binh-quan]]).
`,
  },
  {
    slug: 'giai-dieu-troi-chay-kirnberger',
    title: 'Giai điệu trôi chảy và tính cách các quãng (Kirnberger, Phần II, Abschnitt 3)',
    category: 'composition',
    also: ['harmony'],
    aliases: ['fließender Gesang', 'tính cách quãng Kirnberger', 'bước giai điệu Kirnberger', 'mở đầu giai điệu', 'nhà soạn nhạc phải là ca sĩ'],
    summary: 'Phần II, tập 1, tr. 77 – 104: giai điệu như câu thơ êm; câu đầu phải cho cảm giọng; giai điệu trôi cần hoà âm đúng và không đổi dồn; tritone, quãng 7 lớn và luật giải quyết trong giai điệu; âm lạ nâng giai điệu (Graun); xét từng quãng từ quãng 2 tới quãng 10; bass hợp bước nhảy, soprano hợp bước nhỏ; đọc lời; tầm giọng hợp xướng; đi chromatic và enharmonic; bảng tính cách các quãng đi lên và đi xuống.',
    refs: [KIRNBERGER2_SRC],
    body: `
Sau khi chọn giọng, việc kế tiếp là **đường đi** của giai điệu. Kirnberger muốn nó trôi, dễ nghe, hát hay "nắm" được mà không vấp, như câu thơ êm. So với [[giai-dieu]] và với bài Phần I [[giai-dieu-va-nghich-cheo-kirnberger]].

## 1. Không dạy được việc tìm ý [^kirnberger-1776, tr. 77 – 78]
- Chỉ trong một quãng 8 đã có vô vàn câu nhạc. "Nếu nghìn người cùng dùng âm giai E dur để hát một chủ đề, mỗi người có cách riêng". Vì vậy ông chỉ dặn tránh cái thô, khó nghe, không hát được.

## 2. Câu mở đầu [^kirnberger-1776, tr. 78 – 80]
- Câu đầu phải cho cảm giọng ngay, nên dùng các âm của hợp âm ba chủ; hoàn hảo nhất là mở bằng chủ âm.
::scan kirnberger2 #116 | Mở đầu bằng chủ âm
- Mở bằng âm át thì các âm sau phải xác định giọng, kẻo người nghe tưởng át là chủ rồi bị phá.
::scan kirnberger2 #117,#118,#119 | Mở bằng âm át: nghe như G dur nếu không có âm xác định C dur
::scan kirnberger2 #120,#121 | Một câu mơ hồ giữa G và C; mở bằng âm giữa (mediante)
- Ông rút ra: "cùng một âm trong giọng khác có tác dụng khác hẳn" (G là chủ, hay là át của C). Người trẻ phải học viết tự nhiên trước khi dám làm cái khéo.

## 3. Hoà âm bên dưới giai điệu [^kirnberger-1776, tr. 80 – 83]
- Giai điệu tốt có hoà âm đúng làm nền. Không cảm được hoà âm thì giai điệu không trôi, dù từng bước đều hát được.
::scan kirnberger2 #122 | "Cực cứng, khó chịu": không có hoà âm nào đỡ được
::scan kirnberger2 #123 | Có hoà âm đúng mà vẫn cứng, vì mỗi nốt một hoà âm mới
- Giai điệu trôi thì hoà âm không đổi dồn. I và V (với thể đảo) đủ cho một chuỗi dài; có những bản dài với giai điệu đẹp nhất chỉ trên I, IV, V.
- Tránh đi tritone và quãng 7 lớn, trừ khi muốn cứng vì biểu cảm. **Mọi nghịch âm cảm được trong giai điệu phải giải quyết trong giai điệu**; dẫn âm phải đi lên, trừ khi câu dừng trên nó.
::scan kirnberger2 #124 | A tốt, B có lỗi: nghịch âm không giải quyết trong giai điệu
::scan kirnberger2 #125,#126 | Quãng 7 của hợp âm át được giải quyết; câu dừng ở dẫn âm nên không cần lên

## 4. Âm lạ [^kirnberger-1776, tr. 83 – 85]
- Giai điệu lâu chỉ dùng âm của âm giai dễ thành nhạt: "từ trôi đến nhạt chỉ một bước". Một âm lạ, nhất là ở trọng âm chính, nâng cả câu.
::scan kirnberger2 #127,#128 | Aria của Graun "Conducilo, se puoi": âm cis ở ô 3 nâng giai điệu, mạnh hơn nhiều so với c
- Nhưng tránh các bước tăng, giảm, trừ khi cảm xúc bất an, mãnh liệt.

## 5. Từng quãng [^kirnberger-1776, tr. 85 – 95]
- **Quãng 2**: đi bậc dễ nhất. Chuỗi nửa cung dùng cho biểu cảm buồn và chỉ tai luyện mới nắm; cung liền nhau tối đa ba bước; quãng 2 tăng chỉ ở giọng thứ, từ bậc 6 lên bậc 7, và hiếm.
::scan kirnberger2 #131,#132,#133 | Đi bậc; cách nào dễ chịu hơn
::scan kirnberger2 #141,#142,#143,#144 | Chuỗi nửa cung; ba cung liền; quãng 2 tăng ở giọng thứ
- **Quãng 3**: dễ. Hai quãng 3 lớn liền nhau đi lên thì khó chịu, gần như không hát được (tạo tritone); đi xuống thì tốt. Ông kể một bước lạ ông "chỉ gặp ở Domenico Scarlatti".
::scan kirnberger2 #146,#147 | Hai quãng 3 lớn đi lên (tritone) và đi xuống
- Nhảy nâng câu và tạo trọng âm; quá nhiều làm mệt, quá ít làm buồn ngủ; bước nhỏ phải chiếm đa số. Vui và giận hợp bước nhảy; cảm xúc êm hợp đi bậc.
- **Quãng 4**: chuỗi quãng 4 đi xuống nghe nặng, đi lên thì tốt. Tritone khó hát nhưng mạnh ở chỗ mãnh liệt, nhất là trong recitativo.
::scan kirnberger2 #156,#157,#158 | Chuỗi quãng 4 đi xuống, đi lên; hai quãng 4 liền
- **Quãng 5, 6, 7, 8**: quãng 5 tăng chỉ đi lên (bass được đi xuống); quãng 6 không nhiều liền; quãng 7 nhỏ trên hợp âm át rất dễ hát; quãng 7 lớn cứng, xưa bị cấm, nay dùng khi dễ trúng; quãng 8 rất dễ.
- **Quãng 9** chỉ đi lên, âm dưới phải là âm át; đó là "sức mạnh lớn nhất trong giai điệu", nên dùng hiếm. Nhảy quãng 10, 12 thì hai âm phải thuộc cùng hợp âm.
::scan kirnberger2 #179,#180,#181 | Nhảy quãng 9 và các quãng rộng hơn

## 6. Giọng hát, nhạc cụ và lời [^kirnberger-1776, tr. 95 – 98]
- Bass hợp bước nhảy, soprano hợp bước nhỏ: "aria bass trôi khác aria soprano trôi".
- Nhạc cụ khác giọng hát: rải hợp âm và nhảy nhiều không hại nếu dễ chơi, nên nhà soạn phải biết nhạc cụ. Viết cho giọng hát thì "nhà soạn phải là ca sĩ; nếu tự nhiên không cho giọng thì ít nhất phải hát được trong tâm hồn".
- Đọc lời: từ chính và âm tiết có trọng âm không nhận bước vô nghĩa; lời đọc lên giọng thì giai điệu không đi xuống. Người không đọc diễn cảm được thì ông khuyên: "hãy dành mình cho nhạc khí".
::scan kirnberger2 #182 | Tầm giọng hợp xướng: mỗi bè quãng 10, tối đa quãng 11
- Giữ lối đi đồng nhất: đang đi bậc đừng đột ngột toàn nhảy; đang diatonic đừng đột nhiên nhiều chromatic, kẻo giai điệu thành "sặc sỡ".

## 7. Chromatic và enharmonic [^kirnberger-1776, tr. 99 – 103]
- Mỗi âm lạ là dẫn âm của âm diatonic theo sau và gợi một hoà âm. Đi lên thì âm ngoài âm giai ở phách nhẹ; đi xuống thì ngược lại. Không quá năm nửa cung liền nhau.
::scan kirnberger2 #187,#188 | Ais ở ô 4 sai trong C dur; thay bằng b
::scan kirnberger2 #189,#190 | Đi chromatic lên, xuống: A tốt, B sai
- Enharmonic chỉ có ở chuyển giọng qua hợp âm 7 giảm. Ca sĩ đang giữ âm bị đổi tên tự chỉnh cao độ mà không biết, để khớp với hoà âm mới.
::scan kirnberger2 #193 | Âm as (quãng 3 nhỏ của F) đổi thành gis (quãng 3 của E)

## 8. Tính cách các quãng [^kirnberger-1776, tr. 103 – 104]
Ông nói đây là "theo cảm nhận của tôi", và còn tuỳ ngữ cảnh, phách, hoà âm. Một số dòng:

| Quãng | Đi lên | Đi xuống |
|---|---|---|
| 2 nhỏ | buồn | dễ chịu |
| 2 lớn | dễ chịu, cũng thống thiết | nghiêm, làm yên |
| 3 nhỏ | buồn, đau xót | bình thản, vui vừa |
| 3 lớn | vui | thống thiết, u sầu |
| 4 đúng | vui | bình thản, mãn nguyện |
| tritone | dữ dội | (không ghi) |
| 5 đúng | vui, can đảm | mãn nguyện, làm yên |
| 6 nhỏ | đau xót, van nài | suy sụp |
| 6 lớn | vui, bột phát | hơi đáng sợ |
| 7 lớn | dữ dội, tuyệt vọng | cực đáng sợ |
| 8 | vui, can đảm, khích lệ | rất làm yên |

::scan kirnberger2 #194 | Câu đầu một aria của Benedetto Marcello: "có bước giai điệu nào hợp lời hơn?"
`,
  },
  {
    slug: 'chuyen-dong-va-loai-nhip-kirnberger',
    title: 'Chuyển động, loại nhịp và trọng âm (Kirnberger, Phần II, Abschnitt 4, I – II)',
    category: 'rhythm',
    also: ['composition'],
    aliases: ['Bewegung Takt Kirnberger', 'tempo giusto', 'tính cách loại nhịp', 'nhịp 6/16 Bach', 'alla breve Kirnberger', 'Hasse chỉ dẫn tempo', 'eins zwey drey vier'],
    summary: 'Phần II, tập 1, tr. 105 – 134: chuyển động, nhịp và nhịp điệu biến chuỗi âm thành lời nói; tempo giusto học qua vũ khúc; chuyển động là tính chất, không chỉ nhanh chậm (Sulzer); bè trầm như người đàn ông nghiêm trang; chỉ dẫn tempo của Hasse; vì sao chỉ có nhịp 2, 3, 4 thời; bảng các loại nhịp và tính cách từng loại (alla breve, 2/4, 6/16 của Bach, 4/4 lớn và nhỏ, 3/2, 3/4, 9/8, 3/8, 3/16 của Händel); phách mạnh và nốt kết; phép thử 4 thời và 2 thời; chọn nhịp cho lời.',
    refs: [KIRNBERGER2_SRC],
    body: `
Abschnitt 4 là chương dài nhất của tập 1. Kirnberger viết: một chuỗi âm tự nó chưa thành giai điệu có tính cách; nó vẽ được một cảm xúc là nhờ **chuyển động** (tốc độ), **nhịp** (trọng âm, dài ngắn) và **nhịp điệu** (câu, đoạn). Thiếu chúng, giai điệu như "trẻ con đánh vần" [^kirnberger-1776, tr. 105]. Đối chiếu [[so-chi-nhip]], [[nhip-do]] và [[doi-am-hoa-my-kirnberger]].

## I. Chuyển động [^kirnberger-1776, tr. 106 – 113]
- Tiếng Đức gọi cảm xúc là *Gemüthsbewegung*, "chuyển động của tâm hồn". Người viết phải học chuyển động của mỗi cảm xúc, như nhà hùng biện và nhà thơ.
- **Tempo giusto** là chuyển động tự nhiên của mỗi loại nhịp, học qua các vũ khúc. Nhịp có phách lớn (alla breve, 3/2, 6/4) nặng và chậm hơn nhịp phách nhỏ (2/4, 3/4, 6/8); loure (3/2) chậm hơn menuet (3/4), menuet chậm hơn passepied (3/8). Có nhiều móc kép, móc ba thì chậm hơn: sarabande chậm hơn menuet. Chỉ khi biết điều ấy mới hiểu largo, adagio, allegro, presto thêm bớt bao nhiêu.
- Chuyển động còn là **tính chất**. Ông dẫn Sulzer: cảm xúc có khi như suối êm chảy đều, có khi như suối lũ cuốn hết, có khi như biển dữ vỗ bờ rồi rút để vỗ tiếp.
::scan kirnberger2 #195,#196,#197 | Cùng tốc độ mà chuyển động khác nhau: đều, nhảy, dữ
::scan kirnberger2 #198,#199 | Các mẫu chuyển động khác
- Đừng vô tình "vội" khi viết Allegro hay "kéo" khi viết Largo. Nốt ngắn hợp âm cao hơn âm trầm. Ông so: bass bên bè trên như một người đàn ông nghiêm trang đi bên một cô gái trẻ: cô đi hai ba bước, ông một bước, và cùng tới nơi.
- Ghi tempo cho rõ, kèm chữ chỉ tính chất (maestoso, scherzando, mesto). Hasse chính xác đến mức viết: "Andantino grazioso, ma non patetico, non languente", hay "Un poco lento, e maestoso, ma che non languisca".

## II. Nhịp [^kirnberger-1776, tr. 113 – 134]
- Giai điệu mà mọi âm cùng mạnh, cùng dài thì như một dòng sông đều. Trọng âm trở lại đều đặn thì thành "metrum", như văn vần. Ông ví giai điệu có nhịp với **dáng đi**: bước đều là ô nhịp, bước chia thành các thời; dáng đi có metrum là múa.
- **Vì sao chỉ có 2, 3, 4 thời.** Nghe một chuỗi tiếng gõ đều, ta tự nhóm thành 2, 3 hay 4 và nhấn tiếng đầu. Không ai nhóm 5 hay 7 mà không mệt; nhóm 6 thì được khi nhanh nhưng phải chia nhỏ.
::scan kirnberger2 #200,#201 | Chuỗi tiếng gõ đều và cách tai tự nhóm
::scan kirnberger2 #202,#203 | Nhóm 6 phải chia nhỏ; dấu chấm trên là phách chính
- Cùng số thời mà khác nốt đơn vị (2/2 với 2/4, 3/4 với 3/8) thì khác chuyển động, vì nốt dài luôn được trình diễn nặng hơn. Ông lập bảng: hai thời 2/1, 2/2, 2/4, 2/8 (và các nhịp chia ba 6/2, 6/4, 6/8, 6/16); bốn thời 4/2, 4/4, 4/8 (12/4, 12/8, 12/16); ba thời 3/2, 3/4, 3/8 (9/4, 9/8, 9/16).

### Nhịp hai thời [^kirnberger-1776, tr. 118 – 124]
- 2/1 và 6/2 không còn dùng vì dấu lặng gây rối. Ông kể Bach có một Credo ở alla breve lớn, ghi ¢ để dấu lặng giữ giá trị như alla breve thường.
- **Alla breve** (2/2) dùng rất nhiều trong nhạc nhà thờ, fuga, hợp xướng công phu: nặng và nhấn mạnh, nhưng nhanh gấp đôi giá trị nốt. **2/4** cùng chuyển động mà nhẹ hơn nhiều.
::scan kirnberger2 #204,#205 | Cùng câu ở ¢ (nghiêm) và ở 2/4 (gần như đùa nghịch)
- **6/16** "rất bay, nhẹ", khác hẳn 6/8: "J. S. Bach và Couperin không vô cớ viết vài bản ở 6/16". Chép một fuga 6/16 của Bach sang 6/8 thì nặng nề, "không còn là biểu cảm Bach đặt vào". Ông chê thời nay coi những nhịp ấy là thừa: hoặc đã mất lối trình diễn đúng, hoặc không còn biết phần biểu cảm riêng của chúng.
::scan kirnberger2 #206,#207 | Fuga của Bach ở 6/16, và chép sang 6/8
- Ở nhịp hai thời, âm chính rơi vào phách xuống, chỗ "ngay cả người nông dân thô mộc cũng gật đầu, dậm chân". Người mới viết nên hát hay chơi và gõ nhịp trước khi ghi.
::scan kirnberger2 #208,#209 | Đặt âm chính đúng phách và sai phách ("lỗi thô nhất")
- Ông kể một aria của Peres ("Invano il tuo furore") có lỗi tiết tấu ngay sau khi giọng hát vào, khiến cả phần sau lệch nửa ô. Nghịch âm ngẫu nhiên chuẩn bị ở phách dài, giải quyết ở phách ngắn. Nốt kết luôn rơi vào phách xuống và luôn dài.
::scan kirnberger2 #210 | Nghịch âm ngẫu nhiên: chuẩn bị ở phách dài, giải quyết ở phách ngắn

### Nhịp bốn thời [^kirnberger-1776, tr. 123 – 126]
- 4/4 có hai loại: "lớn" (thay cho 4/2, grave), cực nặng, cho nhạc nhà thờ lớn và fuga; "nhỏ", sống động và nhẹ hơn nhiều, dùng mọi lối.
- Thời 1 và 3 dài ("thời tốt"), thời 2 và 4 ngắn; thời 1 nặng hơn thời 3. Nốt kết rơi thời 1 và giữ đủ bốn thời, trừ khi nhịp điệu bắt đầu bằng phách lấy đà: khi ấy kết chỉ được cảm "cho đến khi một nhịp điệu mới có thể bắt đầu".
::scan kirnberger2 #212,#213,#214 | Nốt kết dài bốn, ba, hai thời tuỳ chỗ câu sau bắt đầu
- **Phép thử 4 thời hay 2 thời**: đếm "eins zwey drey vier". Không có "dấu phẩy" giữa thời 2 và 3 thì là bốn thời. Có một chỗ ngắt như dấu phẩy trong lời nói, thời 1 và 3 nặng như nhau, thì là hai thời. Viết sai nhịp cũng như đặt dấu phẩy sai chỗ trong câu.
::scan kirnberger2 #215,#216 | Cùng giai điệu viết sai nhịp, và viết ở nhịp đúng

### Nhịp ba thời [^kirnberger-1776, tr. 127 – 131]
- **3/2** dùng nhiều nhất trong nhạc nhà thờ: nặng, chậm. Courante 3/2 có khi xen 6/4: Couperin, và "trong tác phẩm của J. S. Bach có rất nhiều".
::scan kirnberger2 #217,#218 | Courante của Couperin xen hai nhịp 3/2 và 6/4
::scan kirnberger2 #219 | Trong nhà thờ 3/2 hơn 3/4, vì 3/4 dễ thành lả lơi
- **3/4** có chuyển động tự nhiên của menuet. **9/8 không phải 3/4 có triolet**: triolet trong 3/4 nhẹ, không nhấn nốt cuối, không vỡ thành móc kép; 9/8 thì ngược lại. Vì thế gigue 6/8 không chép sang 2/4 được.
- **18/16** chỉ sự nhẹ không nhấn; theo ông nó đã mất, vì "ngay cả nhiều người gọi là virtuoso" cũng chơi sáu móc kép như hai triolet.
::scan kirnberger2 #220 | Nhịp 18/16
- **3/8** có chuyển động của passepied. Một gigue trong suite của Händel thực ra ở nhịp ghép 6/16, dù bản in của John Walsh ghi khác: bằng chứng là nốt kết rơi phách mạnh mà chỉ kéo ba móc kép.
::scan kirnberger2 #221 | Gigue trong suite đàn phím của Händel
- Trong nhịp ba, thời 2 dài ở chaconne và nhiều sarabande, ngắn ở nhịp nhẹ. Nhiều điệu múa Anh, nhất là Scotland, kết ở phách lấy đà: "tai chưa luyện cũng nhận ra cái lạ".
::scan kirnberger2 #222 | Thời 2 dài (nghịch âm, kết) và thời 2 nhẹ

### Nhịp ghép và chọn nhịp cho lời [^kirnberger-1776, tr. 131 – 134]
- Khi cả ô chỉ cảm như một thời, phải gộp hai ô làm một (ô nặng, ô nhẹ); nếu không, giai điệu toàn phách nặng, như một câu nói toàn từ một âm tiết đều có trọng âm. Xem [[sieu-nhip]].
- Sự khác nhau của các loại nhịp giúp vẽ "sắc thái của cảm xúc": niềm vui có thể trang nghiêm, rộn rã, hay nhảy nhót tinh nghịch.
- Với nhạc có lời: chọn loại nhịp theo cảm xúc của lời; âm tiết dài rơi thời dài, âm tiết ngắn rơi thời ngắn; từ chính của câu thơ rơi thời 1.
::scan kirnberger2 #223,#224 | "Weiser Damon, dessen Haupt…": dài ngắn xen kẽ
::scan kirnberger2 #225,#226,#227,#228 | "Ein kleines Kind mit Flügeln", "Was toben die Völker", "Versäume nicht die erste Pflicht"
- Với giai điệu hoa mỹ gần như nhịp nào cũng hợp. Graun và Hasse đặt cùng một aria ở những nhịp rất khác nhau "không vì thờ ơ", mà vì nhìn cảm xúc từ hai phía: với cơn ghen, một người cho nó than, người kia cho nó gào [^kirnberger-1776, tr. 134].
`,
  },
  {
    slug: 'nhip-dieu-va-cau-doan-kirnberger',
    title: 'Nhịp điệu: Einschnitt, Abschnitt và độ dài câu (Kirnberger, Phần II, Abschnitt 4, III)',
    category: 'form',
    also: ['rhythm', 'composition'],
    aliases: ['Rhythmus Kirnberger', 'Einschnitt Abschnitt', 'câu 4 ô Kirnberger', 'Cäsur', 'Parto qual navigante', 'nhịp điệu quấn vào nhau'],
    summary: 'Phần II, tập 1, tr. 135 – 153: nhịp điệu là "sức mạnh lớn nhất của giai điệu"; Abschnitt (đoạn có kết trọn) và Einschnitt (câu dừng bằng điểm nghỉ nhỏ); chỉ đoạn cuối mới kết ở chủ âm; nối ritornello với solo (concerto của Bach); độ dài đoạn 6 – 32 ô; số ô chia hết cho 4 dễ nghe nhất; câu 1, 2, 3, 4, 5, 7 ô và khi nào dùng; điểm kết phải rơi thời mạnh; Cäsur rơi đâu cũng được; nhịp điệu quấn vào nhau và nhịp điệu khác nhau giữa các bè; tinh thần của đoạn đầu.',
    refs: [KIRNBERGER2_SRC],
    body: `
"Ai có chút tai nghe đều nhận ra: **sức mạnh lớn nhất của giai điệu đến từ nhịp điệu**" [^kirnberger-1776, tr. 135]. Chuyển động và nhịp cho giai điệu tính cách; nhịp điệu chia dòng giai điệu thành câu lớn câu nhỏ, mỗi câu có nghĩa riêng như câu trong lời nói. Kirnberger so nhịp điệu với phép làm thơ trữ tình: câu nhạc là câu thơ, đoạn nhạc là khổ thơ. Đối chiếu [[cau-nhac]] và [[mo-rong-cau-nhac]].

## 1. Hai nghĩa và hai loại [^kirnberger-1776, tr. 135 – 138]
- Chú thích của ông: chữ *Rhythmus* có hai nghĩa: tính chất nhịp điệu của cả bản ("bản này nhịp điệu sai"), và một đoạn cụ thể ("một nhịp điệu bốn ô").
- Nhạc múa có nhịp điệu theo luật cố định (ông hứa bàn riêng); các loại khác thì tự do chọn "lối thơ" nhạc, nhưng vẫn có luật.
- Như câu nói chỉ hiểu khi tới cuối câu, chuỗi âm chỉ có nghĩa khi gặp **điểm nghỉ**. Điểm nghỉ bằng kết trọn tạo **Abschnitt** (hay *Periode*), như câu có dấu chấm. Điểm nghỉ chỉ bằng một "clausula" giai điệu với hợp âm yên tạo **Einschnitt** (hay *Rhythmus*): hiểu được, nhưng còn chờ câu tiếp.

## 2. Abschnitt: đoạn [^kirnberger-1776, tr. 139 – 141]
- Đoạn kết ở chủ âm chính thì thoả mãn trọn: bản nhạc hết. Kết ở giọng khác thì tai muốn nghe lại giọng chính.
- Vì vậy luật chính là **chỉ đoạn cuối mới kết ở chủ âm chính**. Nhưng tutti trong concerto và ritornello trong aria thường vi phạm. Ông gọi là "tệ hẳn" lối kết về chủ sau hai hay bốn ô ngay đầu bài.
- Cách nối ritornello với phần solo: cho solo vào đúng lúc ritornello kết, như trong concerto đàn phím của J. S. Bach; hoặc cho ritornello kết ở át.
::scan kirnberger2 #231 | Concerto đàn phím của J. S. Bach: phần solo vào ngay chỗ ritornello kết
::scan kirnberger2 #232 | Ritornello kết ở át để khỏi tách khỏi phần solo
- Mọi đoạn nên bắt đầu ở cùng vị trí phách.
- **Độ dài**: đoạn ngắn nhất khoảng 6 – 8 ô, dài nhất không quá xa 32 ô. Đầu bài tránh đoạn quá ngắn, vì tai phải "thấm" giọng chính và lúc đầu sự chú ý còn mạnh. Giọng càng xa thì đoạn càng ngắn.
- Số ô chia hết cho 4 dễ nghe nhất, chia hết cho 3 kém hơn, và luôn phải chia hết cho 2. Ngoại lệ: câu cuối dừng trên hợp âm át nên cần thêm một ô để về chủ (33 thay 32, 49 thay 48), hoặc khi cuối ritornello trùng với đầu phần solo.

## 3. Einschnitt: câu [^kirnberger-1776, tr. 142 – 147]
- Điểm nghỉ nhỏ tạo bằng clausula giai điệu hay dấu lặng; trong hoà âm, bằng hợp âm yên, nhất là hợp âm át. Ít nhất phải có một hợp âm thuận mới. Mạnh nhất là kết nửa; yếu hơn là thể đảo của nó, thể đảo của kết trọn, hay kết trọn đặt ở phách nhẹ (như trong gavotte).
- Câu dài 1 đến 4, 5 ô hay hơn; câu trên 4 ô thường chia bằng **Cäsur**, như chỗ ngắt giữa câu thơ. Tai thích các câu dài bằng nhau; khác biệt là ngoại lệ, để biểu cảm.
::scan kirnberger2 #233 | Aria "Parto, qual navigante": câu đầu chỉ nửa ô, nên chữ "Parto" được nhấn
::scan kirnberger2 #234 | "Mi par ch'io serto la dolce speme": ô 3 chen vào như tiếng vang, không tính
- Câu chen như thế phải cân nhắc, đặt ở bè phụ hay tách bằng piano, forte, và không được làm lệch phách.
- Cả bài toàn câu 1 ô là "bài hát trẻ con"; câu 2 ô sớm thành chán, trừ khi diễn tả cái nhẹ, đùa. **Giai điệu tốt nhất có câu 4 ô**; câu 2 ô thì phải đi đôi.
::scan kirnberger2 #235 | 1 + 1 + 2 = 4: hai đoạn 1 ô phải giống nhau; bỏ một đoạn thì "trái tự nhiên"
::scan kirnberger2 #236 | 3 ô cộng một ô tiếng vang thành 4 ô
- Câu 4 ô không ghép bằng 1 + 3. Câu 3 ô suốt bài chỉ hợp những bài ngắn có tính khôi hài, như điệu múa "Bayerisch". Câu 3 ô dễ nghe hơn trong nhịp ba, và phải đi đôi, hai câu giống nhau.
::scan kirnberger2 #237,#238 | Hai câu 3 ô đi đôi; và nối câu 3 ô với câu 2, 4 ô để gây bất ngờ
- Câu 4 ô có thể kéo dài nốt chính thành 5 ô mà vẫn "tính như 4".
::scan kirnberger2 #239,#240 | Câu 4 ô và cùng câu kéo thành 5 ô
- Câu 5, 7, 9 ô phải chia bằng Cäsur và chỉ dùng cho biểu cảm dữ dội hay rất trang nghiêm. Một aria của Graun gần như toàn câu 5 ô, có câu không có Cäsur, vì lời đòi một điều "phi thường và giận dữ".
::scan kirnberger2 #241 | Aria của Graun "Non v'è là nell'arene del Caucaso crudele": câu 5 ô
::scan kirnberger2 #242,#243 | Câu 7, 9 ô ở nhịp ngắn; câu 5 ô sinh ra từ nốt kéo dài

## 4. Câu bắt đầu và kết ở đâu [^kirnberger-1776, tr. 147 – 151]
- Câu bắt đầu ở thời nào, nửa thời nào cũng được; dễ nhất là ở phách mạnh hay phách lấy đà. Nhưng nếu câu dừng bằng kết nửa hay một kiểu kết, **điểm dừng phải rơi thời mạnh**, vì một kết tự nó là dài.
::scan kirnberger2 #244,#245 | Câu dừng sai phách, và đã sửa
- Điểm nghỉ nhỏ và Cäsur thì rơi đâu cũng được, trên mọi hợp âm trừ nghịch âm ngẫu nhiên. Ông bác lời dạy Cäsur gắn với phách cố định, và dẫn một sonata đàn phím "của Bach" có Cäsur trên mọi nốt móc đơn.
::scan kirnberger2 #246 | Sonata đàn phím "của Bach": Cäsur rơi trên mọi nốt móc đơn
- Bài mở bằng phách lấy đà thì các câu sau cũng vậy (passepied, gavotte, loure). Bắt đầu ở chỗ lạ thì bài dài có thể đổi, nhưng nhịp điệu gốc phải trở lại nhiều nhất, "như giọng chính trong chuyển giọng".
::scan kirnberger2 #247 | Sonata đàn phím của Bach bắt đầu ở chỗ lạ
- Câu sau bắt đầu ở thời 3 của ô 2 thì câu trước như thiếu một phách; nhưng tai cho câu trước ngân tiếp, hai câu **"quấn vào nhau"** (*in einander geschlungene Rhythmen*), rất hay trong aria.
::scan kirnberger2 #248 | Hai câu quấn vào nhau

## 5. Nhịp điệu khác nhau giữa các bè [^kirnberger-1776, tr. 150 – 151]
- Hai bè có thể có nhịp điệu khác nhau: câu của bè trên bắt đầu ở móc đơn thứ tư, câu của bass ở móc đơn thứ hai; hay câu của bè này kết đúng chỗ câu của bè kia bắt đầu. Tai lại thích, có lẽ vì nắm hai chuỗi nhịp điệu cùng lúc là "hoàn hảo hơn".
::scan kirnberger2 #249,#250,#251,#252,#253 | Nhịp điệu khác nhau ở hai bè
::scan kirnberger2 #254,#255,#256,#257 | Aria "posso di gioia pieno oggi sperar": câu của bè hát và bè đệm lệch nhau
- Nhiều bè mà mỗi bè một nhịp điệu thì cần tai sành. Ông đoán đó là lý do các nhà soạn lớn thích fuga nhiều bè, còn người nghe chưa luyện thì thấy chán.

## 6. Bên trong nhịp điệu [^kirnberger-1776, tr. 151 – 153]
- Sáng tạo một câu nhạc nói được "ngôn ngữ của cảm xúc" là việc của thiên tài, không dạy bằng luật. Câu ngắn hợp cái dịu dàng, duyên dáng, nhẹ, đùa; câu dài hợp cái mạnh, nghiêm, thống thiết. Nhưng tinh thần của cảm xúc đến từ chuyển động, nhịp, loại nốt, quãng và hoà âm.
- **Ngay đoạn đầu phải chứa toàn bộ tinh thần của bản**; các đoạn sau giống nó về tinh thần và loại nốt. Đầu bài toàn móc đơn thì sau không nên nhiều nốt chấm dôi với móc kép. Ông chê lối "Ý mới" chen những loại nốt không có ở đâu khác trong bài: cuối bài người nghe "không biết mình vừa nghe gì".
- Lời khuyên: chơi kỹ tác phẩm của các bậc thầy lớn nhất để luyện cảm giác nhịp điệu.
- Nhạc có lời: câu và Cäsur phải theo lời. Một câu nhạc dừng ở chỗ lời không cho nghỉ là lỗi "không thể tha thứ" trong aria. Ông khuyên đọc chương 9 phần II cuốn *Der vollkommene Capellmeister* của Mattheson.
`,
  },
]
