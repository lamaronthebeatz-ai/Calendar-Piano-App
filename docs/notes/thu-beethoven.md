# Thư của Beethoven (sách `thu-beethoven`)

Lamar yêu cầu (30/11): lấy cuốn thư Beethoven trên Internet Archive, **dịch đầy đủ từng bức**, không tóm tắt, không viết lại, chính xác và đúng ngữ cảnh âm nhạc thời ấy.

## Nguồn
- Thứ tự + số thư (1 – 476): Lady Wallace, *Beethoven's Letters (1790–1826)*, 1866 (IA `beethovensletter13065gut` tập 1 = thư 1 – 215, `beethovensletter13272gut` tập 2 = 216 – 476; Gutenberg text, có mục lục).
- **Lời thư dịch từ nguyên văn Đức**: Nohl, *Briefe Beethovens*, 1865 (IA `briefebeethovens00beet`, djvu.txt OCR tốt, chữ ſ) và Köchel, *Drei und achtzig … Original-Briefe … an den Erzherzog Rudolph*, 1865 (IA `10598247bsb`). Wallace chèn thư Köchel theo thời gian, đánh số liền (bản Gutenberg mất dấu "K.") → thư gửi Rudolph không thấy trong Nohl thì tìm ở Köchel.
- Số Nohl trong OCR hay bị đọc sai → đọc song song theo thứ tự, không tách tự động. Đợt 1 (thư 1 – 26) số Wallace = số Nohl.
- Bản Anh Kalischer–Shedlock 1909 (IA `beethovensletter01beet`) dùng khi cần đối chiếu niên đại/văn bản.

## Quy ước dịch (giữ nguyên ở mọi đợt)
- Mỗi bức: `### Thư N. Gửi …` + dòng nghiêng `*ngày tháng — Wallace số N; Nohl số M.*` (Köchel: `Köchel số M`). Ngày trong [ ] là ngày Nohl/Köchel suy ra.
- Thân thư: mỗi đoạn một dòng. Lời chào hai dòng, thơ, địa chỉ: dòng bắt đầu `/ ` (giữ xuống dòng). Lời kết + chữ ký: dòng bắt đầu `~ ` (canh phải). Script `marklines.py` (scratchpad) tự gắn: khối nhiều dòng có chữ ký → `~ `, còn lại `/ `; dòng >110 ký tự để nguyên.
- Chú thích: `- *Chú thích của Nohl:* …` (dịch đủ), `- *Ghi chú của người biên soạn:* …` chỉ khi có nguồn kiểm được (Wikipedia/Kalischer) và ghi nguồn trong câu + `refs`. Không thêm năm, số WoO/Op. hay tiểu sử chưa kiểm.
- Xưng hô: *Du* → "cậu – tớ" (bạn trai thân), "em – anh" (người yêu); *Sie* → "ông/bà/cô – tôi"; Hofmeister ("Herr Bruder") → "ông anh – tôi"; Đại công tước → "Điện hạ – tôi"; Di chúc Heiligenstadt "ta – các người". Tiền: fl., ducat, tal, carolin. *Akademie* → "buổi hoà nhạc (*Akademie*)".
- Chữ Pháp/Ý/Latin trong thư: dịch, giữ nguyên gốc trong [ ] khi là thành ngữ.
- Bài: `content/beethoven-thu-N.ts`, mỗi bài một chặng (~20 – 30 thư), slug `thu-beethoven-<năm>-<năm>`; sách `thu-beethoven` (books.ts, `essay: true`), tủ "Tư liệu gốc" (shelfTopics).
- Markup: `~ ` / `/ ` là khối giữ xuống dòng (thêm vào `Markup.tsx` 30/11).

## Tiến độ
- Đợt 1 (30/11): lời tựa Wallace + Nohl; thư 1 – 26 (`thu-beethoven-1783-1802`). Nohl OCR: thư 27 bắt đầu ~dòng 3290 của `nohl.txt` ("27. Anzeige").
- Đợt 2 (30/11): thư 27 – 50 (`thu-beethoven-1802-1808`), Wallace = Nohl. Thư 51 ("Ihre Freunde, mein Lieber") ở dòng 4167 của `nohl.txt`.
- Đợt 3 (30/11): thư 51 – 93 (`thu-beethoven-1809-1812`). Từ đây Wallace chèn thư Köchel: **thư Wallace có "[K.]" ở chữ ký là thư Köchel** (65 thư: 89, 92, 95 – 97, 110 – 113, 117 – 119, 125 – 126, 132 – 139, 146, 152 – 157, 160, 180, 193, 194, 207, 249, 252, 258, 259, 265 – 275, 284 – 286, 294, 297, 300, 301, 304, 311, 336, 345, 351 – 353, 356, 357). Ánh xạ: Wallace 1 – 88 = Nohl 1 – 88; 89 = K1; 90 = N89; 91 = N90; 92 = K2; 93 = N91. Köchel: thư ở `koechel.txt` dòng ~600 – 3640 (OCR in hai lần một số trang), chú thích Köchel đánh số ở cuối sách (dòng ~3660 trở đi). Nohl thư 92 bắt đầu sau dòng ~5600 của `nohl.txt` ("Töplitz 15. August 1812" là cuối N91).
- Wikipedia API bị giới hạn tần suất (rate limit) khi gọi dồn: chỉ tra khi thật cần, cách nhau vài giây.
- Đợt 4 (30/11): thư 94 – 116 (`thu-beethoven-1812-1813`). Ánh xạ: 94 = N92, 95 – 97 = K3 – K5, 98 – 109 = N93 – N104, 110 – 113 = K6 – K9, 114 – 116 = N105 – N107; tiếp: 117 – 119 = K10 – K12, 120 = N108 (Treitschke, `g4.txt` dòng ~490; `nohl.txt` ~dòng 6370). Chú thích Köchel số 9 – 17 ở `koechel.txt` dòng 3700 – 3800.
- Đợt 5 (30/11): thư 117 – 139 (`thu-beethoven-1814`). Ánh xạ: 117 – 119 = K10 – 12; 120 – 124 = N108 – 112; 125 – 126 = K13 – 14; 127 = N113; 128 = Nohl Phụ lục I (Kauka); 129 = N114; 130 = Phụ lục II; 131 = N115; 132 – 139 = K15 – 22. **Thư gửi Kauka nằm ở Phụ lục cuối Nohl** (`nohl.txt` dòng 17294 trở đi, số La Mã I – XII). Tiếp: 140 = Phụ lục III (11/1/1815), 141 = IV, 142 = ?, 143 = N116 (Landrecht, `g5.txt`), 144 = N117 (Pasqualati), 146 = K23, 147 = N118 (Spohr), 151 = N119 (Salomon); Nohl "Zweite Abtheilung 1815 bis 1822" bắt đầu ở N118. Chú thích Köchel 18 – 44 ở `koechel.txt` dòng ~3800 – 3960.
- Đợt 6 (30/11): thư 140 – 162 (`thu-beethoven-1815`). Ánh xạ: 140 – 142 = Phụ lục III – V; 143 = N116; 144 = N117; 145 = Phụ lục VI; 146 = K23; 147 = N118; 148 – 150 = Phụ lục VII – IX; 151 = N119; 152 – 157 = K24 – 29; 158 = N120 (Birchall, nguyên văn tiếng Anh); 159 = N121; 160 = K30; 161 = N122; 162 = N123. Wallace xếp sai năm vài thư (146 có lẽ cuối 1815, 150 có lẽ 1816) — ghi trong bài. Tiếp: 163 = N124 (Zmeskall, oratorio Hội Bạn nhạc), 164 = N125 (Milder), 165 = N126 (Ries 20/1/1816); Phụ lục X – XII (1816) về sau. Nohl N119 – N130 ở `nohl.txt` dòng ~7000 – 7420.
- Đợt 7 (30/11): thư 163 – 190 (`thu-beethoven-1816`). Ánh xạ: 163 – 175 = N124 – N136; 176 = Phụ lục X (giấy uỷ quyền); 177 – 179 = N137 – N139; 180 = K31 (chú thích Köchel 44, Op. 96); 181 – 185 = N140 – N144; 186 = Phụ lục XI; 187 = Phụ lục XII (bản quét in "XIII"; hết phần Kauka); 188 – 190 = N145 – N147. Nohl N146 có thêm mẩu hỏi – đáp hội hoạ/âm nhạc mà Wallace bỏ — đã dịch. Tiếp: 191 = N148 (Birchall 1/10/1816, tiếng Anh, `nohl.txt` ~8026); Köchel K32 (tháng 11/1816) ở `koechel.txt` ~1900, chú thích 45 trở đi ~3971.
