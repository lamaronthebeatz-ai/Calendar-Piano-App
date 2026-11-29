import type { Article } from '../wiki'
import { KIRNBERGER2_SRC } from './kirnberger-c'

/** Kirnberger, Phần II — Abtheilung 2 (1777, đối âm kép) và 3 (1779, phần kết, mẫu nhạc, chỉnh âm). Chú thích ảnh "(@)" được script điền tập/trang từ kirnberger2.json. */
export const kirnbergerD: Article[] = [
  {
    slug: 'doi-am-kep-quang-tam-kirnberger',
    title: 'Đối âm kép ở quãng 8 (Kirnberger, Phần II, Abschnitt 5, I)',
    category: 'polyphony',
    aliases: ['doppelter Contrapunct Kirnberger', 'đối âm kép quãng 8 Kirnberger', 'Versetzung Verwechslung Umkehrung', 'canon đối âm kép', 'Gasparini đối âm kép'],
    summary: 'Phần II, tập 2 (1777), tr. 3 – 65: đổi chỗ bè để có đa dạng; ba loại đối âm kép (quãng 8, 10, 12) và cách nhận ra loại; bảng "9 trừ"; luật quãng 5 và quãng 4, quãng 9 và quãng 7 không giải; ba nghĩa Versetzung, Verwechslung, Umkehrung; thêm bè nền thứ ba; ba bè và bốn bè đổi được mọi cách (6 và 24 hoán vị); ví dụ của J. S. Bach "viết cho đôi tai uyên bác" và của Gasparini; đối âm kép quãng 8 trong canon.',
    refs: [KIRNBERGER2_SRC],
    body: `
Tập 2 (1777) chỉ có một chương, Abschnitt 5, dày hơn 230 trang: **đối âm kép** (*doppelter Contrapunct*). Kirnberger viết dài như vậy vì đối âm kép "không thể thiếu" cho fuga và cho sự đa dạng trong nhạc nhiều bè. Đối chiếu [[doi-am-kep]], [[doi-am-kep-fux]] và [[fugue-chorale-va-doi-am-kep-albrechtsberger]].

## 1. Đổi chỗ bè [^kirnberger-1777, tr. 3 – 5]
- Muốn giữ người nghe, cần đa dạng. Ngoài ý mới và mô phỏng, có hai cách: nhắc một đoạn ở giọng gần (chuyển giọng), và **đổi chỗ bè**: bè trên thành bè dưới.
::scan kirnberger2 #258 | Bốn bè (a) nhắc lại ở (b): alto và tenor đổi chỗ, hai bè ngoài chỉ dịch lên quãng 5
- Đổi chỗ làm đổi quãng, nên không phải câu nào cũng đảo được: sau khi đảo, hoà âm và tiến hành phải vẫn sạch.
- Mọi trường hợp quy về ba: đối âm kép ở **quãng 8**, **quãng 10**, **quãng 12**. Cách nhận ra loại (chú thích của ông): cộng số quãng của một nốt ở lần đầu với số quãng của nó ở lần sau, rồi trừ 1.

## 2. Ở quãng 8 [^kirnberger-1777, tr. 5 – 10]
- Mỗi bè có thể dời một hay hai quãng 8 lên hoặc xuống, vào chỗ của bè khác, mà câu vẫn sạch.
::scan kirnberger2 #259,#260,#261,#262 | Bốn bè A và các đổi chỗ B – F: soprano ↔ alto, alto ↔ tenor, tenor ↔ bass, soprano ↔ bass (dời hai quãng 8), và đổi cả bốn
::scan kirnberger2 #263,#264,#265,#266,#267 | Một câu hai bè trên cantus firmus, đảo theo mọi cách (1) – (8)
- Dời hai quãng 8 để chừa chỗ cho một, hai bè giữa khi muốn làm thành ba, bốn bè.

## 3. Bảng đổi quãng và luật quãng 5 [^kirnberger-1777, tr. 11 – 17]
- Lấy **9 trừ** số quãng: 1 ↔ 8, 2 ↔ 7, 3 ↔ 6, 4 ↔ 5. Thuận vẫn thuận, nghịch vẫn nghịch. Chỗ khó là **4 ↔ 5**: hai quãng 4 song song sẽ đảo thành hai quãng 5 song song.
- Chú thích của ông: "khó quá nên phải sai chút" không phải lời bào chữa, vì người thạo đối âm luôn sắp được câu sạch cả khi đảo. Một câu cứng, không hát được cũng không bào chữa được bằng cái khó; nghệ thuật là giữ vẻ đẹp của giai điệu sau khi đảo.
- Mọi thể đảo hợp âm (6, 6/4, 6/5, 4/3, 2) vốn đã là đối âm kép ở quãng 8.
- **Luật 1**: câu sẽ đảo ở quãng 8 không bắt đầu, không kết bằng quãng 5, vì khi đảo sẽ thành hợp âm 6/4.
- **Luật 2**: giữa câu cũng tránh quãng 5, vì nó và quãng 4 (khi đảo) quá rỗng ở hai bè.
- Ngoại lệ: quãng 4 tăng ↔ quãng 5 giảm; quãng 4 ở nốt lướt ngắn; quãng 5 trước quãng 6 ở nốt lướt bất quy tắc (đảo thành 4 trước 3).
::scan kirnberger2 #272,#273,#274,#275 | Quãng 4 tăng và quãng 5 giảm dùng được
::scan kirnberger2 #276,#277,#278 | Quãng 4 lướt; quãng 5 trước quãng 6 ở nốt lướt bất quy tắc
- Quãng 5 và 4 cũng dùng được ở hai bè nếu có nốt hợp âm "đánh sau" để câu nghe như ba, bốn bè. Nhưng câu nghe như chuỗi quãng 5 song song thì "rất tệ".
::scan kirnberger2 #280,#281,#282,#283 | Nốt hợp âm đánh sau làm hai bè nghe như ba bè

## 4. Quãng 9, quãng 7 và ba chữ [^kirnberger-1777, tr. 18 – 21]
- Dời quãng 9 lại gần một quãng 8 thì thành quãng 2, nhưng đó chưa phải đảo thật: quãng 2 ấy vẫn mang tính quãng 9. Muốn đảo thật phải dời hai quãng 8.
::scan kirnberger2 #286 | Quãng 9 dời hai quãng 8 để thành đảo thật
- Chú thích định nghĩa ba chữ ông dùng: **Versetzung** (dời) là đưa các bè lại gần mà không vượt nhau; **Verwechslung** (đổi) là trao giai điệu giữa các bè mà quãng không đổi; **Umkehrung** (đảo) là đổi chỗ làm đổi quãng.
- Quãng 9 giải về quãng 8 cần tránh ở hai bè, vì khi đảo sẽ về đồng âm hay thành quãng 7 không giải. Cách chữa: khi giải, cho bè dưới đi tiếp lên hay xuống một quãng 3.
::scan kirnberger2 #287 | Chữa quãng 9: bè dưới đi tiếp một quãng 3 lúc giải
- Quãng 7 không giải (đảo của quãng 9) bị các thầy dạy nghiêm cấm; "thời nay" người ta dùng, miễn thêm một quãng khác lúc giải.
::scan kirnberger2 #288,#289 | Quãng 7 không giải với một quãng thêm lúc giải; nhịp nhanh thì treo quãng 9 thay quãng 8 rỗng
- Cũng tránh nhiều quãng 3, 6 liên tiếp, và tránh quãng 6 có quãng 4 đi kèm.
- Chỉ đối âm quãng 8 giữ nguyên chỗ cung và nửa cung khi đảo, nên giữ cùng hoà âm gốc.
::scan kirnberger2 #291,#292,#293,#294,#295 | Ví dụ dài: đối âm kép bắt đầu ở ô 7 và được đảo về sau

## 5. Ba bè [^kirnberger-1777, tr. 30 – 44]
- Thêm bè thứ ba làm bè nền dưới, bè giữa hay bè trên.
::scan kirnberger2 #306,#307,#308 | Thêm một bè nền dưới, một bè giữa, một bè trên cho đối âm hai bè
- Có bè nền thì được tự do: quãng 5, 4 ở đầu bài hay cuối câu; quãng 5 song song giữa hai bè được bè thứ ba "chữa".
::scan kirnberger2 #309,#310,#311,#312 | Quãng 5, 4 và quãng 5 song song khi đã có bè nền
- Ba bè đổi được hết cả sáu cách (ông ký hiệu 1 – 2 – 3) thì mỗi cặp bè phải là một đối âm kép hai bè đúng luật.
::scan kirnberger2 #327,#328,#329 | Ba bè đổi được sáu cách
- Ví dụ của **J. S. Bach** với sáu biến thể: quãng 5 và 4 dùng như thường bị cấm, nên hợp âm 6/4 xuất hiện ở bè dưới.
::scan kirnberger2 #331,#332,#333,#334 | Ví dụ ba bè của J. S. Bach và sáu cách đảo
- Kirnberger viết: "Bach, người hay viết cho đôi tai uyên bác", không dễ hiểu với người mới học, vì họ chưa cảm rõ bè nền còn thiếu; chỉ nên bắt chước khi đã chín. Bach cũng dùng quãng 9 vốn bị cấm khi đảo [^kirnberger-1777, tr. 41].
::scan kirnberger2 #335,#336,#337 | Bach đảo cả quãng 9

## 6. Bốn bè [^kirnberger-1777, tr. 44 – 56]
- Ba bè trên đổi đủ sáu cách trên một bè nền cố định; cả bốn bè đổi nhau thì vẫn chỉ có một bè nền thật, và chỉ cần tránh nhiều quãng 4 liên tiếp.
::scan kirnberger2 #342 | Bốn bè: từ ô 13 tới ô 16 câu đủ bốn bè, về sau lặp lại với các bè đổi chỗ
- Khi một bè thành bass mà bè trên xuống, bè dưới lên một quãng 8, hai bè ấy phải theo luật hai bè (*Bicinium*), tránh cả quãng 5. Ví dụ của Gasparini: bass và alto ở đối âm quãng 8, tenor và soprano cũng vậy.
::scan kirnberger2 #343,#344,#345,#346 | Ví dụ của Francesco Gasparini
- Bốn bè đổi được hết cho 24 cách sắp; ví dụ của ông còn cho ra một canon 4 ô cách nhau 1 ô.
::scan kirnberger2 #361,#362,#363 | Câu bốn bè đổi được 24 cách, và canon rút ra từ nó

## 7. Ứng dụng vào canon [^kirnberger-1777, tr. 57 – 65]
- Nhắc chủ đề sau khi nó đã xong là **mô phỏng** (ở đồng âm, quãng 2, quãng 3…); bè sau vào khi bè trước chưa xong là **canon**.
- Cách làm canon hai bè: bè 2 chép bè 1; viết đối âm mới cho bè 1; đối âm ấy lại sang bè 2; cứ thế.
- Canon viết ở đối âm kép quãng 8 cho thêm một canon khi đảo: đồng âm thành quãng 8; quãng 2 trên thành quãng 7 dưới; quãng 3 trên thành quãng 6 dưới.
::scan kirnberger2 #364,#365,#366,#367 | Canon và mô phỏng
::scan kirnberger2 #379,#380,#381,#382 | Canon ở đối âm kép quãng 8 và bản đảo của nó
`,
  },
  {
    slug: 'doi-am-kep-quang-muoi-va-muoi-hai-kirnberger',
    title: 'Đối âm kép ở quãng 10 và quãng 12; hệ các đối âm (Kirnberger, Phần II, Abschnitt 5, II – III)',
    category: 'polyphony',
    aliases: ['đối âm kép quãng 10', 'đối âm kép quãng 12', 'Kirnberger phê bình Fux', 'đối âm quãng 3 quãng 5', 'mẹo hai khoá nhạc', 'fuga b moll Bach Kirnberger'],
    summary: 'Phần II, tập 2, tr. 66 – 160: bảng quãng của đối âm quãng 10, luật cấm quãng 3 và 6 liên tiếp, phê bình Fux về quãng 8 "che" bằng bước nhảy; làm hai bè thành ba, bốn bè; canon bốn bè từ một khuông; fuga b moll của Bach; đối âm quãng 12 và quãng 5, các nghịch âm dùng được; phê bình các ví dụ của Fux; hệ các đối âm quãng 3, 4, 5, 6, 7, 8, 9; "Naturalist" và nhiều bass cho một giai điệu; mẹo tưởng tượng hai khoá nhạc.',
    refs: [KIRNBERGER2_SRC],
    body: `
Tiếp [[doi-am-kep-quang-tam-kirnberger]]. Ở quãng 10 và quãng 12, khi đảo các quãng đổi nhiều hơn, nên luật chặt hơn; đổi lại, các đối âm này cho thêm bè dễ hơn.

## 1. Ở quãng 10 [^kirnberger-1777, tr. 66 – 74]
- Bè trên dời xuống 10 bậc hoặc bè dưới dời lên 10 bậc. Bảng: 1 ↔ 10, 2 ↔ 9, 3 ↔ 8, 4 ↔ 7, 5 ↔ 6, 6 ↔ 5, 7 ↔ 4, 8 ↔ 3.
::scan kirnberger2 #387,#388,#389 | Hai bè cách xa hơn quãng 10: dời thêm quãng 8 (a), dời 17 bậc (b), hay 17 và 15 bậc để chừa chỗ bè giữa (c)
- **Luật 1**: không hai quãng 3, không hai quãng 6 liên tiếp, vì khi đảo sẽ thành quãng 8 và quãng 5 song song. Đó là "một ràng buộc lớn": khó viết vừa đúng vừa hay.
- Fux trong *Gradus ad Parnassum* cho phép quãng 8, 5 song song nếu "che" bằng một bước nhảy quãng 4 xen giữa. Kirnberger: những quãng 8 ấy "không chịu nổi", nhất là ở bè ngoài và trên phách mạnh. Nếu cố ý cho giai điệu đi quãng 8 với bass, thì quãng 3 liên tiếp lại được.
::scan kirnberger2 #390,#391 | Quãng 8 "che" bằng bước nhảy quãng 4, như Fux cho phép
::scan kirnberger2 #392,#393 | Giai điệu cố ý đi quãng 8 với bass: quãng 3 liên tiếp dùng được
- Đối âm quãng 3 suy ra từ quãng 10; nó cũng phải tránh quãng 6 liên tiếp (đảo thành quãng 4), trừ khi có bè nền.
- **Luật 2**: tránh quãng 4, nhất là quãng 4 chuẩn bị bằng quãng 3, vì khi đảo sẽ thành quãng 7 không giải. Được: quãng 6 nhỏ rồi quãng 6 lớn; trong phong cách galant, quãng 7 nhỏ rồi quãng 7 giảm.
- Khi đảo, quãng giai điệu có thể đổi lớn, nhỏ. Ông khuyên cứ thêm dấu thăng, giáng để có giai điệu hay hoặc chuyển giọng tốt hơn [^kirnberger-1777, tr. 73 – 74].
::scan kirnberger2 #402,#403,#404,#405,#406 | Ví dụ đối âm quãng 10 và các bản đảo

## 2. Từ hai bè thành ba, bốn bè [^kirnberger-1777, tr. 85 – 105]
- Câu hai bè ở đối âm quãng 10 hầu như luôn làm được ba bè: thêm bản sao một bè, cách nó quãng 10.
::scan kirnberger2 #430,#431,#432 | Thêm bản sao một bè cách quãng 10
- Bốn bè: thêm bản sao cách quãng 10 dưới bè trên và trên bè dưới, hay cách quãng 3; rồi đổi tiếp hai bè trên ở quãng 8.
::scan kirnberger2 #438,#439 | Bốn bè từ hai bè bằng bản sao cách quãng 10
::scan kirnberger2 #440,#441 | Bốn bè bằng bản sao cách quãng 3
- Ông bác những tác giả dạy rằng muốn làm bốn bè từ hai bè thì phải viết ở đối âm quãng 12. Lời dạy ấy sai và còn khó hơn: ở quãng 12, quãng 3 liên tiếp được, nhưng khi thêm bè chúng lại thành quãng 8. Đối âm quãng 10 có lợi hơn vì bè ngoài có quãng 6, dễ nghe; còn ở quãng 12 bè ngoài gần như chỉ còn quãng 5 và quãng 8.
- Ví dụ Cis dur: ông viết "không nghĩ tới bè thêm", vậy mà "không đổi gì" vẫn thành ba, bốn bè.
::scan kirnberger2 #464,#465,#466,#467 | Ví dụ Cis dur thành ba, bốn bè

## 3. Canon bốn bè từ một khuông, và fuga b moll của Bach [^kirnberger-1777, tr. 106 – 112]
- Nối các đối âm quãng 3 với nhau, một giai điệu cho ra canon bốn bè, mỗi bè đọc cùng một khuông nhạc bằng khoá riêng.
::scan kirnberger2 #472,#473,#474 | Canon bốn bè, mỗi bè đọc một khuông bằng khoá riêng
- Ông nói: khéo, nhưng "không khuyên ai mất thời gian vào đó"; còn phí thời gian hơn là làm 2000 biến thể của một câu vài ô như "đối âm Valentini", "chẳng có giai điệu hay lý lẽ".
- Rồi ông trích một **fuga b moll của Bach** (chép sang giọng dễ đọc hơn): câu đi từ hai bè lên ba, bốn bè, có canon chậm một thời ở chuyển động thuận và chuyển động ngược. Ba, bốn bè dùng đối âm quãng 10; các biến thể hai bè phần lớn dùng đối âm quãng 8 [^kirnberger-1777, tr. 108].
::scan kirnberger2 #477,#478,#479,#480 | Trích fuga b moll của J. S. Bach, các cách dời và đảo
::scan kirnberger2 #481,#482,#483,#484 | Fuga b moll của Bach: ba và bốn bè

## 4. Ở quãng 12 và quãng 5 [^kirnberger-1777, tr. 113 – 139]
- Bè trên dời xuống 12 bậc hoặc bè dưới lên 12 bậc; dời lại một quãng 8 thì thành **đối âm quãng 5**. Bảng quãng 12: 1 ↔ 12, 3 ↔ 10, 5 ↔ 8, 6 ↔ 7.
- Quãng 3 liên tiếp được, cả song song lẫn ngược hướng, nhưng đừng lạm dụng.
- **Quãng 6** chỉ được khi nó hay bè dưới đã được chuẩn bị, rồi nốt dưới đi xuống một bậc, vì khi đảo nó là quãng 7 phải giải xuống.
::scan kirnberger2 #494,#495 | Quãng 6 chuẩn bị bằng âm gốc và bằng quãng 7
::scan kirnberger2 #496,#497 | Đảo kép: bè ngoài ở quãng 12, bè giữa ở quãng 5
- Mọi nghịch âm ngẫu nhiên dùng được (4 – 3, 7 – 6, 9 – 8) trừ **6 – 5**, vì nó đảo thành quãng 7 không giải. Ông đặt ba trường hợp cạnh nhau: 9 – 8 ở đối âm quãng 8, 4 – 3 ở quãng 10, 6 – 5 ở quãng 12.
::scan kirnberger2 #534 | 6 – 5 ở đối âm quãng 12 và 9 – 8 ở đối âm quãng 8
- Trong phong cách galant, quãng 7 đánh thẳng không chuẩn bị cũng dùng được; ông lấy một ví dụ từ sonata của **Händel**.
::scan kirnberger2 #508 | Trích sonata của Händel: quãng 7 và 6 ở đối âm quãng 12
- Một câu nhỏ đảo được ở quãng 8, 10 và 12: ba đối âm chính liên hệ nhau ngay trong hợp âm ba C – E – G.
::scan kirnberger2 #543,#544 | Câu chính, thêm quãng 3 thành ba, bốn bè, rồi đảo ở quãng 8, 10, 12

## 5. Phê bình Fux [^kirnberger-1777, tr. 132 – 139]
- "Không người nghe nào, khi phải ghê tởm nghe quãng 5, 8 liên tiếp, lại hài lòng với lời bào chữa rằng chúng có đó vì một đối âm."
- Ví dụ đối âm quãng 12 trong *Gradus* có hai quãng 8 liên tiếp ở bè ngoài, khi đảo lại thành quãng 5: "hoàn toàn đáng bỏ".
::scan kirnberger2 #545,#546,#547,#548 | Ví dụ đối âm quãng 12 của Fux và bản đảo
- Fux tự cấm "nhảy quãng 3 không chữa được quãng 5, 8", vì nốt ở phách nhẹ "coi như không có"; vậy mà ông lại cho nhảy quãng 4 chữa được. Kirnberger: ở bè ngoài vẫn khó chịu, vì quãng 8 luôn rơi phách mạnh, còn nốt lướt ở phách nhẹ thì không ai nghe thấy. Ví dụ đối âm quãng 10 của Fux có quãng 8 ở phách mạnh ô 7, 8, 9: "đáng bỏ".
::scan kirnberger2 #551,#552,#553 | Quãng 8 "chữa" bằng nhảy quãng 3, quãng 4: vẫn nghe như quãng 8 và quãng 5
- Nhảy quãng 6 lớn bị Fux cấm vì khó hát; "thời nay" không ai ngại, nhất là đi lên.
::scan kirnberger2 #558,#559 | "Fux bỏ" và "Fux sửa"
- Đối chiếu cách Fux tự trình bày: [[doi-am-kep-fux]], [[he-thong-fux-gradus-ad-parnassum]].

## 6. Hệ các đối âm [^kirnberger-1777, tr. 149 – 154]
- Đối âm quãng 6 là quãng 3 đảo ở quãng 8; đối âm quãng 4 là quãng 5 đảo ở quãng 8. Vậy có các đối âm quãng 3, 4, 5, 6, 8 (quãng 10 là quãng 3, quãng 12 là quãng 5, cách nhau một quãng 8). Quãng 7, 2 và 9 có được bằng cách chồng các đối âm.
::scan kirnberger2 #580,#581 | Đối âm quãng 5 và 4; quãng 3 và 6
::scan kirnberger2 #585,#586,#587 | Đối âm quãng 9 có được từ đối âm quãng 5 chồng lên nhau
- Ông nhắc lại: dạy rằng "phải viết ở quãng 9 hay quãng 12 mới làm được bốn bè" là sai; đó chỉ là tình cờ. Thêm quãng 6 cũng được, như J. S. Bach làm.
::scan kirnberger2 #591 | Thêm quãng 6 thay quãng 3, như J. S. Bach

## 7. Ai cũng gặp đối âm kép [^kirnberger-1777, tr. 155 – 160]
- Đối âm kép xuất hiện cả ở những nhà soạn "gần như không biết đối âm kép là gì". Một "Naturalist" có thể đặt nhiều bass khác nhau dưới một giai điệu, và tất cả đều có gốc ở đối âm kép.
::scan kirnberger2 #594,#595,#596,#597,#598 | Một giai điệu và các bass dời bậc 2, 3, 4…
- **Mẹo dễ nhất**: viết bè mới mà không nghĩ tới luật, chỉ tưởng tượng hai khoá nhạc cho một bè (vd. khoá soprano và khoá Sol, khoá tenor và khoá alto), rồi sửa sao cho câu đúng với cả hai cách đọc. Ông liệt kê cặp khoá cho đối âm quãng 3, quãng 5, và bộ ba khoá cho cả hai.
::scan kirnberger2 #599,#600 | Cặp khoá cho đối âm quãng 3
::scan kirnberger2 #601,#602,#603,#604 | Cặp khoá cho đối âm quãng 5 và bộ ba khoá cho cả hai
`,
  },
  {
    slug: 'canon-va-nghe-thuat-doi-am-kirnberger',
    title: 'Biến hình giai điệu, ostinato và canon: nghệ thuật hữu ích và trò vô ích (Kirnberger, Phần II, Abschnitt 5, cuối)',
    category: 'polyphony',
    also: ['composition'],
    aliases: ['đảo chiều đi ngược tăng giảm trường độ', 'brodlose Künste', 'ostinato Kirnberger', 'Goldberg Kirnberger', 'canon C. P. E. Bach Friedemann Bach Fasch', 'Wende dich zu mir'],
    summary: 'Phần II, tập 2, tr. 160 – 232: giai điệu đảo chiều, đi ngược, tăng và giảm trường độ; khi nào hữu ích, khi nào thành "nghệ thuật không ra bánh mì"; nhạc có lời và đặt lời sai; danh sách các trò đối âm vô ích; ostinato của Händel và Bach (Crucifixus, 30 biến tấu trên bass một aria, "Vom Himmel hoch"); vòng 12 giọng; fuga hát "Wende dich zu mir" của Kirnberger; mẹo xoay tờ giấy; canon của C. P. E. Bach, W. F. Bach và Fasch; lời kết về đối âm kép và fuga.',
    refs: [KIRNBERGER2_SRC],
    body: `
Phần cuối Abschnitt 5 chuyển từ luật sang **cách dùng**: biến hình một giai điệu, viết trên bass lặp, viết canon. Kirnberger phân biệt rõ cái hữu ích với cái ông gọi là "nghệ thuật không ra bánh mì" (*brodlose Künste*).

## 1. Biến hình một giai điệu [^kirnberger-1777, tr. 160 – 168]
- Một giai điệu không cần đối âm vẫn hiện ra nhiều dạng: **đảo chiều** (đi lên ở chỗ trước đi xuống), **đi ngược** (từ cuối về đầu), đảo chiều và đi ngược cùng lúc.
::scan kirnberger2 #605,#606,#607,#608 | Một giai điệu, bản đảo chiều và bản đi ngược
- Đảo chiều "rất có ích": nó sinh những giai điệu đẹp, bất ngờ, mà không có cách ấy thì khó nghĩ ra. Ghép các câu nhỏ thuận và đảo còn kéo dài được giai điệu "mà không chen ý lạ".
::scan kirnberger2 #617,#618,#619 | Kéo dài giai điệu bằng cách ghép câu thuận và câu đảo
::scan kirnberger2 #620,#621,#622 | Ví dụ của J. S. Bach
- Trong nhạc đàn phím của Bach và của nhiều nhà soạn lớn có cả những bản đảo chiều "từng nốt ở mọi bè" mà giai điệu vẫn hay, viết vẫn sạch: điều đó cho thấy "những bậc thầy lớn nhất".
- Với nhạc có lời thì vô ích: lời thường chỉ hợp một chiều giai điệu, và đảo chiều làm đặt trọng âm sai. Ngay bass đi ngược bè trên cũng có thể làm hỏng cách đọc lời.
::scan kirnberger2 #623,#624,#625,#626 | "bis in den tiefsten Grund": đảo chiều làm hỏng cách đọc lời
- Ai đủ kiên nhẫn làm "nhạc cho mắt" thì nên chọn lời *Hallelujah*, *Amen*. Đi ngược vô ích cho câu dài; bản chơi xuôi và ngược cùng lúc thuộc loại "thảm hại và vô dụng nhất".
- **Tăng, giảm trường độ** rất có ích trong fuga, nhưng quá đà khi mỗi bè vào lại tăng gấp đôi thêm: "tai tốt không nghe nổi".
::scan kirnberger2 #628,#629 | Tăng và giảm trường độ

## 2. Các trò vô ích [^kirnberger-1777, tr. 168 – 171]
Ông kể: những bài không có bước liền bậc nào, hay không có bước quãng 3, 4; đối âm "nhảy, khập khiễng, chấm dôi"; đối âm cấm quãng 3, 5, 8 hay cấm hợp âm 7; đối âm chỉ lặp vài nốt; đối âm cấm một nốt (f, hay e). Ông ví chúng với những bài văn mà tác giả tự hành hạ để bỏ hẳn chữ r hay chữ s.
::scan kirnberger2 #630,#631,#632 | Đối âm cấm dùng nốt f, nốt e

## 3. Ostinato hữu ích [^kirnberger-1777, tr. 171 – 173]
- Không phải ostinato nào cũng vô ích. Loại hữu ích lặp một câu ngắn, thường ở bass, với giai điệu luôn mới bên trên, thậm chí với canon ở mọi quãng. Ông gọi đó là "loại khéo và khó nhất trong toàn bộ khoa học âm nhạc", mà vẫn nghe như không bị ràng buộc. Xem [[ostinato]].
::scan kirnberger2 #637,#638 | Bass ostinato của Händel trong *Alexander's Feast*
- Của J. S. Bach, ông kể một **Crucifixus** trong một bản Lễ, "đầy cảm xúc", và một bass aria có **30 biến tấu**, trong đó có canon ở đồng âm và ở mọi quãng tới quãng 9, và cả một fuga bốn bè. Cùng loại nghệ thuật là các biến tấu trên chorale "Vom Himmel hoch, da komm ich her" in ở Nürnberg.
::scan kirnberger2 #639,#640,#641 | Bass ostinato của Crucifixus và bass của aria có 30 biến tấu
::scan kirnberger2 #642,#643 | Chorale "Vom Himmel hoch, da komm ich her" của Bach

## Ghi chú của người biên soạn
Kirnberger không gọi tên các tác phẩm. Bass aria với 30 biến tấu, có canon ở mọi quãng tới quãng 9, khớp với *Goldberg-Variationen* BWV 988; các biến tấu canon trên "Vom Himmel hoch" là BWV 769; Crucifixus là trong Lễ b moll BWV 232. Đây là đối chiếu của người biên soạn, không có trong sách.

## 4. Thông thái rởm và một fuga mẫu [^kirnberger-1777, tr. 173 – 218]
- Đưa một câu nhỏ đi hết vòng 12 giọng theo quãng 5 là một trò "thông thái rởm": đơn điệu, và chuyển giọng thì cứng.
::scan kirnberger2 #644 | Một câu chuyển từ C sang G, rồi lặp mãi theo vòng quãng 5
- Ví dụ tổng hợp các biến đổi (đảo chiều, tăng, giảm trường độ, mọi lối vào): **fuga hát của Kirnberger** trên câu "Wende dich zu mir und sei mir gnädig" (xin Chúa quay lại cùng con và thương xót con).
::scan kirnberger2 #645,#646,#647,#648 | Fuga hát "Wende dich zu mir" của Kirnberger, các dạng của chủ đề
- Tiếp theo là một đối âm ba bè đảo đủ mọi cách ở quãng 8.

## 5. Đối âm thuận bằng chuyển động ngược; mẹo xoay giấy [^kirnberger-1777, tr. 219 – 224]
- Một bè đảo được ở cả quãng 8, 10 và 12 thì không được vượt bè kia. Dễ hơn là làm đảo được ở 10 và 12, rồi đảo kết quả ở quãng 8.
::scan kirnberger2 #713 | Bè đảo được ở quãng 8, 10 và 12
- Giai điệu nào có tầm không quá quãng 5 (hay quãng 7 nhỏ, giảm) cũng có một đối âm thuận hoàn toàn bằng chuyển động ngược: chính nó, đảo chiều.
- Mẹo: viết ngược giai điệu bằng khoá Fa, xoay tờ giấy, đọc bằng khoá soprano, sẽ ra bản đảo chiều. Mẹo chỉ đúng ở giọng G; giọng khác dùng khoá khác. Nhưng "những trò này nếu cố tìm thì thành lố bịch, cứng, nhạt nhẽo".
::scan kirnberger2 #714,#715,#716 | Cantus firmus và bản chuyển động ngược

## 6. Canon của các bạn [^kirnberger-1777, tr. 225 – 231]
- Ông in các canon "do vài người bạn gửi": một của **C. P. E. Bach** (Hamburg), canon chuyển động ngược; bốn của **Wilhelm Friedemann Bach**, canon ba lớp cho 6 bè; một của **Fasch**, canon bốn lớp cho 8 bè chuyển động ngược, vào sau hai ô.
::scan kirnberger2 #726,#727 | Canon chuyển động ngược của C. P. E. Bach
::scan kirnberger2 #728,#729,#730,#731 | Canon ba lớp cho 6 bè của W. F. Bach

## 7. Lời kết của tập 2 [^kirnberger-1777, tr. 232]
- Ông dừng "khi chưa làm xong" lý thuyết đối âm kép và canon. Ông viết dài vì người mới học phải làm chủ đối âm kép: nó cho giai điệu và sự đa dạng ý mà vẫn giữ một tính cách, điều không có được "nếu cứ viết ra những gì lần lượt nảy ra".
- Ai làm chủ viết sạch và ba đối âm chính (quãng 8, 10, 12) thì chỉ cần xem mẫu.
- Ông định minh hoạ bằng mẫu của các bậc thầy: nhạc nhà thờ ("chỗ ngồi thật" của đối âm kép), với các chorale fuga của Hans Leo Hassler đang in ở Breitkopf; và phong cách galant, với các song ca trong opera của Graun.
- "Để viết fuga, phần này là tuyệt đối cần." Nhưng: một fuga chỉ đúng một cách máy móc thì dễ; một fuga có thẩm mỹ, biểu cảm, nhịp điệu thì đối âm kép "giúp ít hoặc chẳng giúp gì". Xem [[fugue]].
`,
  },
  {
    slug: 'phan-ket-va-mau-nhac-kirnberger',
    title: 'Phần kết: bênh vực đối âm, luật của Bach, phê bình Rameau, Musikalisches Opfer, Scarlatti (Kirnberger, Phần II, tập 3)',
    category: 'polyphony',
    also: ['musicology'],
    aliases: ['Regula Joh. Seb. Bachii', 'Kirnberger phê bình Rameau', 'Musikalisches Opfer canon Kirnberger', 'Stölzel Kyrie', 'Scarlatti thư 1717', 'Capranica 1591', 'Erbarm dich unser Gott Kirnberger', 'Anna Amalia Allegro'],
    summary: 'Phần II, tập 3 (1779), tr. 3 – 178: đối âm quãng 7 và 12 kiểu đảo; bênh vực đối âm kép và canon (Vincenzo Galilei, Heinichen, Stölzel, thư C. P. E. Bach "ai không biết viết sạch…"); canon làm sai nghĩa lời; Kyrie hai dàn của Stölzel và lời chê tổng phổ 20 bè mà chỉ ba bè thật; luật năm bè của J. S. Bach; phê bình bass nền của Rameau; các canon trong Musikalisches Opfer và các canon mới; Kyrie của Bach; một thánh vịnh "từ Nga"; cantata và Allegro của Công chúa Amalia; thánh vịnh "Erbarm dich unser Gott"; thư của A. Scarlatti (1717) và định nghĩa âm nhạc của Capranica (1591).',
    refs: [KIRNBERGER2_SRC],
    body: `
Tập 3 (1779) mang tên "Beschluß von doppelten Contrapuncten" (phần kết về đối âm kép). Phần lớn tập là **mẫu nhạc**, kèm những trang bàn luận sắc nhất của Kirnberger về đối âm, Bach và Rameau. Trang tên ghi ông là "nhạc sĩ cung đình của Công chúa Amalia nước Phổ".

## 1. Đối âm quãng 7 và mười hai kiểu đảo [^kirnberger-1779, tr. 3 – 13]
- Đối âm đã dời ở quãng 3 mà còn dời tiếp được ở quãng 5 thì cho thêm kiểu thứ tư: **đối âm quãng 7**. Quãng 10 ở câu gốc khi ấy thành quãng 4, nên phải có bè nền hay phải được chuẩn bị.
::scan kirnberger2 #744,#745,#746,#747 | Câu gốc trên cantus firmus và các bản dời ở quãng 3, 5, 7
- Ông in mười hai kiểu đảo và nói còn tìm được rất nhiều nữa. Có kiểu canon chuyển động ngược chậm nửa ô; kiểu bè trên theo sau hay đi trước một thời; kiểu cả cantus firmus và đối âm cùng thành canon; một câu dời được tới quãng 9.
::scan kirnberger2 #748,#749,#750 | Các kiểu canon rút ra từ cùng câu

## 2. Bênh vực đối âm kép và canon [^kirnberger-1779, tr. 13 – 17]
- Vô ích là những trò bỏ bê giai điệu đẹp, viết sạch, nhịp điệu đúng. Nhưng coi đối âm kép và canon là vô ích, "như nay hay làm", thì lại quá đà: "không biết ví dụ nào một nhà soạn nhạc viết được cái đẹp mà không hiểu đối âm kép". Phải ghét sự lạm dụng, không ghét cách dùng đúng.
- Ông dẫn **Vincenzo Galilei** (khoảng 1580): những thứ ấy nếu dùng đúng mức, đúng lúc, đúng chỗ thì không đáng khinh. Galilei viết khi chỉ canon mới được coi là đẹp; ngày nay phải lo chúng thành "nghệ thuật đã mất".
- Mô phỏng là "con cái của canon". Ông bác ý cho rằng nhà soạn opera không cần luật: người cho rằng chỉ biểu cảm mới quan trọng và viết sạch là thông thái rởm thì "không đáng bác bỏ mà đáng thương". Một nhà soạn opera thật phải biết **hơn** mọi người chuyên đối âm kép: biết mọi điều của họ, lại làm chủ phong cách tự do, "gần như một môn học lớn ngang thế".
- Chú thích: thư của C. P. E. Bach gửi Kirnberger ngày 30.12.1778 viết: "Ai không biết viết sạch thì sống và chết như kẻ dốt… Tôi không thích biểu cảm nào không có viết sạch… Viết sạch nâng biểu cảm lên; lỗi làm hỏng nó" [^kirnberger-1779, tr. 14].
- **Heinichen** chế giễu đối âm kép và canon, nhưng vẫn viết rằng nhà soạn opera giỏi phải hiểu đối âm trước. Kirnberger cho rằng Heinichen chỉ chê sự lạm dụng, và chê "để chọc tức một nhà đối âm lớn thời đó".
- **Stölzel**, Kapellmeister ở Gotha, "một trong những nhà đối âm kép lớn nhất", cuối một chuyên luận về canon lại viết rằng Thượng đế ban âm nhạc cho một mục đích cao hơn việc ép các bè vào cùng nốt, cùng dòng. Kirnberger: điều đó không có nghĩa Stölzel coi canon là vô giá trị; phải biết tách cái hữu ích, cái đẹp khỏi cái tồi.
- Canon trong nhạc có lời dễ làm sai nghĩa, vì các bè hát cùng lời lệch nhau. Ví dụ của ông: "Ihre Boten schreien draußen, und die Engel des Friedens weinen bitterlich" (sứ giả của họ kêu la bên ngoài, và các thiên thần hoà bình khóc lóc thảm thiết) có thể thành "Die Engel des Friedens schreien draußen…".
- Người chê đối âm thường là người chưa có dịp, tài hay kiên nhẫn để học. Ông kết đoạn bằng: "Muốn viết cái dễ cho đẹp, phải làm chủ cái khó nhất; hạ xuống thì dễ, nâng lên thì khó" [^kirnberger-1779, tr. 17].

## 3. Kyrie hai dàn của Stölzel; tổng phổ nhiều bè mà ít bè thật [^kirnberger-1779, tr. 18 – 40]
::scan kirnberger2 #762,#763,#764 | Kyrie hai dàn hợp xướng trong một Missa của G. H. Stölzel, trang đầu
- Ông in Kyrie này vì nay ít ai viết tám bè thật: "tổng phổ hơn hai mươi bè mà chỉ là ba bè". Với các nhà soạn chạy theo mốt thì còn tha được; với người viết sách giáo khoa thì "không thể tha".
- Ông có bản tay của Scheibe (Kapellmeister ở Copenhagen) một tổng phổ 19 bè mà chỉ là ba bè, và phân tích nó: các bè tenor, bass hát, oboe, violin, flute, trumpet đều nhân đôi ba bè ấy; timpani "đặt rất dở". Chú thích: tệ nhất là bè bass hát không đi cùng bè nền mà chỉ là bè giữa; người nghe đứng xa dàn có bè nền sẽ nghe sai.
- Kyrie của Stölzel dạy cách viết hai dàn đối đáp rồi hợp lại cuối bài, và cách cho nhạc cụ đi đồng âm hay quãng 8 với giọng hát. Ông nói rõ không coi nó là mẫu giai điệu đẹp: lời chỉ hai ba chữ thì ít chất liệu.
- Ông dẫn Sulzer: nhạc nhiều bè "có gì trang nghiêm và lớn lao", hợp những lúc cần làm xúc động bằng sự lộng lẫy.

## 4. Luật năm bè của Bach và phê bình Rameau [^kirnberger-1779, tr. 41 – 45]
- Cách nhân đôi trong nhạc nhiều bè đã bàn ở Phần I, ở cuốn *Die wahren Grundsätze zum Gebrauch der Harmonie*, và ở Sulzer. Các ví dụ thực hành của J. S. Bach khớp với luật của Kirnberger, nên theo ông "hệ thống của Rameau dựa trên nguyên tắc hoàn toàn sai".
- **Regula Joh. Seb. Bachii**: "In compositione quinque partibus instructa non sunt duplicandae ♯, 4, 5♭, … 7 et 9" — trong bài năm bè không nhân đôi nốt mang dấu thăng (dẫn âm), quãng 4, quãng 5 giảm, quãng 7 và quãng 9.
::scan kirnberger2 #787 | Luật của J. S. Bach về nhân đôi trong năm bè
::scan kirnberger2 #788,#789,#790,#791 | Các ví dụ năm bè kèm theo luật
- Chỉ ai biết âm gốc thật của mỗi hợp âm mới biết nốt nào nhân đôi được. Ông mở *Traité de l'harmonie* (1722) của Rameau ở trang 341 và chỉ ra bass nền Rameau ghi cho một bài thánh vịnh sai ở nhiều ô (ô 4: A thay vì D; ô 6: G thay vì B; ô 9, 14, 16, 18, 20, 25, 26, 28 – 29, ô áp chót…). "Bài thánh vịnh này hẳn là một kiệt tác theo ý ông ta; cứ thế mà suy ra phần còn lại."
- Ông còn chê giai điệu của Rameau "không xứng phong cách nhà thờ", giống bài hát rong, và lấy làm lạ khi có tác giả Đức giới thiệu hệ thống Rameau cho đồng hương. Đối chiếu [[tranh-luan-rameau-rousseau]] và [[bass-nen-va-phu-luc-kirnberger]].

## 5. Musikalisches Opfer và các canon [^kirnberger-1779, tr. 17, 45 – 62]
- Kirnberger kể lại: J. S. Bach được vua Phổ cho nghe đàn ở Potsdam, ứng tác trên một chủ đề vua đưa, rồi soạn lại và in thành *Musicalisches Opfer* (Leipzig, 1747). Ông in các canon trong đó, đã giải, "vì vẻ đẹp của chúng".
::scan kirnberger2 #792 | Chủ đề vua Phổ đưa ra và canon vĩnh cửu trên chủ đề ấy
::scan kirnberger2 #793,#794,#795,#796 | Các canon trong Musikalisches Opfer, bản giải của Kirnberger
- Ông in thêm các canon mới để "biết nhiều loại": một canon C. P. E. Bach gửi, "hoàn toàn mới" với ông, khó nhất ở chỗ bắt đầu giảm trường độ; Fasch làm thêm ba canon cùng kiểu; một canon của Kirnberger với hai bộ lời, một bộ nói về chậm (tăng trường độ) và nhanh (giảm trường độ).
::scan kirnberger2 #827,#828 | Canon có lời "Lauft doch so schnell nicht nach dem Ziel"
- Một canon khác C. P. E. Bach gửi chưa giải. Lần giải thứ hai của Kirnberger có chỗ không sạch, ông hỏi lại, và Bach trả lời (ông chép nguyên): "Từ ô 9 đến hết ô 12 có nhiều tự do mà tôi sẽ không bao giờ dám. Việc không thể thì ông không làm thành có thể được. Tôi muốn, nếu được, giữ sự trong sạch trong mọi nghệ thuật…" [^kirnberger-1779, tr. 72].

## 6. Kyrie của Bach và một thánh vịnh "từ Nga" [^kirnberger-1779, tr. 73 – 74]
- Hai canon bốn bè vào cách nhau quãng 5 có vẻ là trò thông thái rởm; một **Kyrie của J. S. Bach** theo sau cho thấy ích lợi của chúng. Kyrie này "khác mọi nhạc nhà thờ trước đó", vì dùng cả thể đảo của hợp âm nghịch.
::scan kirnberger2 #831,#832,#833 | Kyrie của J. S. Bach, các bè vào cách quãng 5
- Ông in đầu một thánh vịnh rất cổ của "Giáo hội Hy Lạp", chỉ toàn hợp âm ba nguyên vị. Công chúa Amalia nhận các bản chép trên giấy da "từ Nga"; ký âm khó giải đến mức ông đoán nó "có từ nhiều trăm năm".
::scan kirnberger2 #840,#841 | Thánh vịnh "từ Nga": chỉ hợp âm ba nguyên vị
- Ghi chú của người biên soạn: niên đại "nhiều trăm năm" là phỏng đoán của Kirnberger, chưa được kiểm chứng.

## 7. Nhạc của Công chúa Amalia và của Kirnberger [^kirnberger-1779, tr. 74 – 142]
- "Hiếm khi một nghệ sĩ làm một tác phẩm dễ một cách bậc thầy nếu chưa thạo những bài tập khó."
- Tiếp đoạn mở đầu đã in ở Phần I: cantata *Der Tod Jesu* (lời Ramler) do **Công chúa Amalia** phổ nhạc. Chú thích dẫn thư của Naumann, Kapellmeister ở Dresden: bản nhạc "đáng được biết đến", làm vẻ vang tác giả và "khiến khối nhà soạn nhạc chuyên nghiệp phải hổ thẹn".
::scan kirnberger2 #842,#843 | Cantata Der Tod Jesu của Công chúa Amalia
::scan kirnberger2 #856,#857 | Allegro cho hai violin và bè nền của Công chúa Amalia
- Thánh vịnh của Kirnberger "theo đúng các nguyên tắc đã trình bày": **"Erbarm dich unser Gott!"**, theo Thánh vịnh 50 và 51, mở đầu bằng violin.
::scan kirnberger2 #879,#880 | Thánh vịnh "Erbarm dich unser Gott" của Kirnberger, trang đầu

## 8. Thư của Alessandro Scarlatti (1717) [^kirnberger-1779, tr. 143 – 175]
- Cuối Phần II, Kirnberger in hai văn bản dịch từ tiếng Ý "để chứng minh âm nhạc gồm những luật đặt trên lý do chắc chắn, không tuỳ tiện".
- Văn bản thứ nhất là thư trả lời (tháng 4.1717) của Alessandro Scarlatti, Kapellmeister thứ nhất của vua ở Naples, cho một câu hỏi gửi từ "một xứ phương Tây" (tháng 12.1716). Hai nhà soạn nhạc tranh cãi về lối vào của soprano 2 ở chữ "Miserere nobis" trong một bản Lễ bốn bè tên *Scala Aretina*: bè vào bằng quãng 2 với alto, không chuẩn bị. Kirnberger không nêu tên tác giả.
::scan kirnberger2 #926,#927 | Chỗ bị chê: soprano 2 vào bằng nghịch âm ở "Miserere nobis"
- Scarlatti viết: luật có để biết dùng thuận, nghịch sao cho hoà âm "lay động cảm xúc". Chỉ có thuận thì nhạt; nghịch như màu, như sáng tối trong hội hoạ. Nghịch phải chuẩn bị: một nốt đứng yên ("bị buộc") trong khi nốt kia di chuyển, rồi nốt bị buộc đi xuống về thuận. Lý lẽ của ông: "nghịch là rối loạn, mà rối loạn giả định trật tự có trước; bị trói giả định tự do có trước".
::scan kirnberger2 #928,#929,#930 | Ví dụ của Scarlatti: quãng 2, 4, 7, 9 được chuẩn bị, hai bè
- Ông không phán xử ("không muốn làm thầy, quan toà hay nhà lập pháp"), nhưng trả lời từng điểm người bị chê đưa ra để bênh vực:
  - Tự do phải không phạm luật, và phải khiến người ta khâm phục trí tuệ.
  - Thói quen chỉ thành luật khi đáng làm mẫu; "cái mới trong luật chung thường là nguồn gốc của sai lầm tai hại".
  - "Toà án của tai là đúng và duy nhất để phán hoà âm, nhưng không phán được khoa học; đó là việc của lý trí."
  - Giữ luật không làm âm nhạc nghèo mà làm nó "trĩu hoa trái"; luật cần như "cánh cho chim, buồm và chèo cho thuyền".
- Kèm theo là một bài bốn bè của Scarlatti, "Drey Gedanken und eine Harmonie" (ba ý, một hoà âm), viết để cho thấy nghịch âm được chuẩn bị.
::scan kirnberger2 #952,#953 | Bài bốn bè của Scarlatti, "ý thứ nhất"

## 9. Định nghĩa âm nhạc của Capranica (1591) [^kirnberger-1779, tr. 176 – 178]
- Văn bản thứ hai: âm nhạc là "phần thứ tư của Mathesis", tên gọi từ các Muse; có âm nhạc "không được tạo" (thần linh) và "được tạo" (suy niệm và thực hành).
- Mười hai luật đối âm: bè đi tự nhiên; cấm hai thuận hoàn toàn liên tiếp; đi ngược hướng khi có thuận hoàn toàn; nghịch giải về thuận gần nhất; mở và kết bằng thuận; chọn nốt và điệu thức theo nghĩa của lời; học fuga, mô phỏng, canon nơi các tác giả cổ điển "nhưng đừng chép lại"; tránh tritone; đặt hình nốt theo âm tiết dài ngắn.

## Ghi chú của người biên soạn
- Các câu trích trong bài dịch từ bản tiếng Đức Kirnberger in, không phải từ nguyên bản tiếng Ý hay Latin.
- Thánh vịnh của Kirnberger và các bản của Amalia dài hàng chục trang; bài chỉ đặt trang đầu. Toàn bộ nằm trong bản quét.
`,
  },
  {
    slug: 'chinh-am-va-tranh-luan-marpurg-kirnberger',
    title: 'Chỉnh âm và cuộc tranh luận với Marpurg (Kirnberger, Phần II, tập 3, phụ)',
    category: 'pitch',
    also: ['musicology'],
    aliases: ['Kirnberger Marpurg', 'Versuch über die musikalische Temperatur', 'quãng 5 10935:16384', '7 quãng 5 và một quãng 3', 'phản Rameau C. P. E. Bach', 'Lambert bình quân'],
    summary: 'Phần II, tập 3, tr. 179 – 189: Kirnberger kể đã công bố năm 1766 quãng 5 thấp hơn quãng 5 thuần 1/12 comma (bảy quãng 5 thuần cộng một quãng 3 thuần), báo cho Euler, được Lambert dùng để lên dây bình quân; bài điểm sách Versuch über die musikalische Temperatur (1776) của Marpurg; ba ưu điểm của chỉnh âm Kirnberger; thư của C. P. E. Bach "nguyên tắc của tôi và của người cha quá cố là phản Rameau".',
    refs: [KIRNBERGER2_SRC],
    body: `
Cuối tập 3 là hai bài ngắn về **chỉnh âm**, viết trong cuộc tranh luận với Friedrich Wilhelm Marpurg. Chỉnh âm của Kirnberger đã bàn ở [[thang-am-va-chinh-am-kirnberger]]; bình quân ở [[luat-binh-quan]].

## 1. "Von der Temperatur" [^kirnberger-1779, tr. 179 – 180]
- Kirnberger viết: trong tập thứ tư *Clavierübungen* (1766), ông lần đầu công bố một quãng 5 thấp hơn quãng 5 thuần 2 : 3 đúng 1/12 "Quintenexcess" (comma Pythagore), và quãng 4 cao hơn 3 : 4 chừng ấy.
- Cách tìm: lên dây bảy quãng 5 thuần, thêm một quãng 3 thuần 4 : 5, được quãng 4 có tỉ lệ **8192 : 10935** (tức 2¹³ : 3⁷ · 5). Quãng 5 tương ứng là **10935 : 16384**.
- Ông nhắc lại phát hiện ở lời tựa *Vermischte Musicalien* (1769), ở bảng âm giai trong Phần I và ở *Allgemeine Theorie der schönen Künste* của Sulzer.
- Ông kể đã cho **Euler** xem phát hiện này năm 1766, "khi ông còn ở đây", và lưu ý rằng 10935 : 16384 là quãng 5 gần nhất để vòng 12 quãng 5 cho ra bình quân. **Lambert**, trong *Mémoires* của Viện Hàn lâm Hoàng gia (Berlin) năm 1774, tr. 64, đã đề nghị bảy quãng 5 và một quãng 3 lớn để lên dây bình quân.

## 2. Bài điểm sách về Marpurg [^kirnberger-1779, tr. 181 – 188]
Kirnberger in một bài điểm sách viết ở ngôi thứ ba ("người điểm sách", không ghi tên) về *Versuch über die musikalische Temperatur* của Marpurg (Breslau: Korn, 1776).
- Theo bài điểm, Marpurg muốn đánh đổ chỉnh âm Kirnberger, đưa bình quân lên, và chứng minh lý thuyết hoà âm của Kirnberger sai, còn Rameau là "nhà lập pháp duy nhất".
- Marpurg kể trong lời tựa rằng Kirnberger từng đến khoe sẽ "dồn Rameau vào chân tường", rồi xin ông hoãn phản bác để khỏi hỏng việc bán sách. Người điểm sách gọi đó là "khoác lác".
- Người điểm sách chê Marpurg viết dài, dùng logarit mà không cần. Phương pháp Lambert, theo Marpurg, cần lên dây 77 quãng 5 thuần và 11 quãng 3 thuần, và Marpurg nói xong trong "nửa khắc"; người điểm sách nói phải mất bốn giờ.
- **Ba ưu điểm của chỉnh âm Kirnberger** theo bài điểm: dễ lên dây; mỗi giọng có tính cách riêng; các quãng gần tỉ lệ thuần. Về ưu điểm thứ hai, người điểm sách viết: hợp âm E – Gis – H nghe khác C – E – G, và khi lên dây theo Kirnberger thì có "một vẻ dễ chịu thô ráp".
- Bài điểm so Marpurg với những người bênh "xoáy" của Descartes chống Newton, và khuyên ông đọc *Neues Organon* của Lambert.

## 3. Lời của Kirnberger [^kirnberger-1779, tr. 188 – 189]
- Ông viết: Marpurg "không đáng trả lời", và "ai chẳng biết những gì Marpurg còn biết về âm nhạc là học từ tôi?". Ông nói mình viết chỉ để "đưa người trẻ vào một con đường tốt hơn".
- Ông chép hai câu trong thư của **C. P. E. Bach** gửi ông: "Cách cư xử của ông Marpurg với ông thật đáng ghê tởm", và "Ông có thể nói to rằng nguyên tắc của tôi và của người cha quá cố của tôi là phản Rameau."
- Mục "Nachricht" cuối sách gọi tập *Gedanken über die Temperatur des Herrn Kirnberger* (Berlin & Leipzig: Decker, 1775) của "một người yêu nhạc" là "phụ lục rất cần" cho tập 3.

## Ghi chú của người biên soạn
- Phần này là một bên của cuộc tranh luận. Bài không đánh giá ai đúng; số liệu tỉ lệ ghi theo bản in, người biên soạn đã kiểm lại phép tính 2¹³ = 8192 và 3⁷ · 5 = 10935.
- Người viết bài điểm sách không được ghi tên trong bản in.
`,
  },
]
