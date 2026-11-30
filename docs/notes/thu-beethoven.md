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
- Đợt 2 (30/11): thư 27 – 50 (`thu-beethoven-1802-1808`), Wallace = Nohl. Thư 51 ("Ihre Freunde, mein Lieber") ở dòng ~4505 của `nohl.txt`.
