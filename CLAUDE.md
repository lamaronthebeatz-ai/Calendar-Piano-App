# Trung tâm lý thuyết âm nhạc học by Lamar — ghi chú cho Claude

App cá nhân của Lamar (giáo viên piano): thời khoá biểu + học viên (riêng tư, có mã khoá) và thư viện âm nhạc lớn (Lý thuyết, Âm nhạc học, Tủ sách, Quiz). Giao diện tiếng Việt. Local-first, không backend. React + Vite + Tailwind, PWA, `createHashRouter`.

## Làm việc với chủ repo
- Trả lời bằng tiếng Việt, xưng "tao – mày" **chỉ trong khung chat**. Nội dung app không bao giờ dùng "mày/tao": gọi người đọc là "bạn", ghi chú người soạn viết "người biên soạn".
- **Trích dẫn và sự kiện phải có nguồn.** Chưa đối chiếu nguyên văn hoặc nguồn mâu thuẫn thì ghi rõ trong bài. Không đưa câu nổi tiếng nguồn gốc mập mờ. Không chép/phát tán sách còn bản quyền (chỉ tóm lược, trích ngắn có trang); không vượt captcha IMSLP.
- Repo **công khai**: không bao giờ ghi mã khoá app vào code/commit/file; kiểm thử màn khoá bằng cách giả `crypto.subtle.deriveBits` (màn chào, dấu kiểm PBKDF2) hoặc `crypto.subtle.digest` (khu riêng tư, SHA-256 cũ) — mẫu ở `notes/security.md`. Không ghi thông tin cá nhân của Lamar (tên thật, trường, liên lạc) vào file trong repo trừ khi Lamar bảo.
- Làm trên `main`. Push lên `main` là GitHub Actions tự deploy GitHub Pages.
- Commit: tiếng Việt, một dòng tóm tắt + trailer phiên; không ghi tên/model ID trong commit hay code.

## Mở đầu và kết thúc phiên (bắt buộc)
- **Đầu phiên:** đọc `docs/STATUS.md` (việc dở, việc chờ Lamar, số liệu nền) rồi chỉ mở `docs/notes/<phần>.md` của việc đang làm. Định hỏi Lamar điều gì → tra `docs/notes/decisions.md` trước. Cần một quy trình (kiểm tra, chụp ảnh, chờ CI, xuất PDF, thêm trang) → `docs/notes/workflow.md`.
- **Cuối phiên / sau mỗi push:** sửa `docs/STATUS.md` (vừa xong, dở gì, chờ gì, đề xuất tiếp), ghi quyết định mới của Lamar vào `decisions.md`, lỗi công cụ mới vào `workflow.md` § Bẫy.

## Cách làm việc (tối ưu token, code chuẩn)
1. **Đọc ít, đọc đúng chỗ.** Ghi chú chi tiết từng phần nằm ở `docs/notes/*.md` (bảng dưới) — chỉ mở file của phần đang làm. Tìm bằng `grep -n` rồi đọc đoạn cần (`sed -n a,bp`), không đọc cả file lớn; không đọc lại file vừa sửa.
2. **Đề xuất ngắn, làm ngay khi đã rõ.** Chỉ hỏi khi quyết định thật sự thuộc về Lamar. Không kể lể phương án sẽ không làm.
3. **Sửa nhỏ bằng Edit / script thay thế có `assert`**, không viết lại cả file. Không code thừa, không comment kể lể; comment chỉ giải thích *vì sao*.
4. **Theo mẫu có sẵn** của repo (hook, lớp CSS, `tint.ts`, `useStageTilt`, `audio.ts`…) thay vì viết cái mới. CSS hiệu ứng để file riêng cạnh component.
5. **Kiểm tra trước khi báo xong:** chạy bộ lệnh dưới; thay đổi giao diện thì chụp ảnh Playwright (điện thoại 393×852 + màn rộng) và đo khung hình khi có hiệu ứng. Không đưa lệnh kiểm qua `| tail` mà không có `set -o pipefail` (từng nuốt mất lỗi `check:links`). File thử nghiệm chỉ ghi vào scratchpad, không vào repo. Tắt server bằng PID, không `pkill -f`.
6. **Cập nhật ghi chú** của phần vừa đổi trong `docs/notes/` (ngắn, ghi điều Claude sau cần biết: file, quyết định, lỗi đã gặp). Thêm phần mới thì thêm một dòng vào bảng dưới. Không phình CLAUDE.md.
7. Báo cáo cuối: vài gạch đầu dòng — đã làm gì, chưa kiểm được gì (vd. Safari thật).
8. **Tiết kiệm token cho việc lớn:** gộp nhiều bước vào một lệnh/script Python (sửa hàng loạt, sinh nội dung, kiểm tra), xem output bằng `tail`/đếm thay vì in toàn bộ. Ảnh: xem ít, cắt đúng vùng, ghép nhiều ảnh vào một tờ (contact sheet) thay vì đọc từng cái. Việc thủ công lặp lại hàng trăm lần (chép nhạc bằng tay, xem từng trang) → tìm cách tự động trước (vd. thí dụ sách: **cắt ảnh từ scan bằng `::scan`, không khắc LilyPond** — Lamar đã chọn). Chạy bộ kiểm tra đầy đủ **một lần** trước push, không chạy lặp sau mỗi sửa nhỏ. Lệnh dài hơn 2 phút (Playwright đủ, chờ CI) chạy nền với vòng `until` — một thông báo khi xong (công thức ở `workflow.md`).
9. **Nội dung thư viện không đánh lẻ:** kiến thức từ sách mới gộp vào bài cùng chủ đề (mục `## Theo sách gốc …`), không tạo loạt bài riêng theo từng cuốn, trừ khi Lamar yêu cầu.

## Trước khi push
```bash
npx tsc -b && npm run lint && npm test && npm run check:links && npm run build && npm run budget
npx playwright test --project='chromium-*' --trace off   # khi đổi giao diện (~5 phút, chạy nền); WebKit chạy trên CI
npx playwright test --project='mic-*' --workers=1 --trace off   # test thu micro, chạy riêng (máy bận làm micro giả giật)
```
CI chạy đủ các bước + WebKit, hỏng là không deploy (`docs/notes/testing.md`).
Lint còn 4 warning cũ (setState trong effect, fast refresh) — chấp nhận được. `check:links` kiểm mọi `[[slug]]`, slug trùng, slug và chặng trên bản đồ.

## Luật code đã trả giá mới có
- **Effect không trả về giá trị** ngoài hàm dọn dẹp: `useEffect(() => { x() }, …)` — `scrollIntoView`/`scrollTo` trả Promise trên Chrome mới, React gọi nó như hàm dọn dẹp → sập (Android).
- **Hiệu ứng không bao giờ là điều kiện để nội dung hiện ra** (lỗi iPhone/Safari): nội dung phải thấy được cả khi animation không chạy. Ưu tiên hiệu ứng theo thời gian chạy một lần; scroll-driven chỉ trang trí.
- Không animation lặp vô hạn bằng thuộc tính ngoài compositor (từng làm cả trang tính lại style 60 lần/giây); thanh đếm giờ dùng `CountdownBar`, không `setInterval` + state.
- Chỉ animate `transform`/`opacity`. Không `mask-image`, `clip-path` động, `backdrop-filter` lồng nhau trên lớp đang chuyển động. Shorthand `animation` reset `animation-timeline` → khai báo timeline sau cùng.
- Trong callback `startViewTransition` chờ bằng `setTimeout`, không `requestAnimationFrame` (rAF không chạy → treo).
- Android (`IS_ANDROID`, `html.is-android`): không nghiêng theo con quay, không blur kính, bìa nhỏ `covers/thumb`.
- Chữ `.text-gold-gradient` không có `text-shadow` (iOS vẽ vệt tối) — dùng `filter: drop-shadow` ở dòng chứa.
- So sánh bài theo `slug`, không theo tham chiếu đối tượng.
- Chỉ giao diện tối (`applyDarkTheme`) — đừng thêm lại công tắc theme. Vàng là màu nhấn duy nhất; màu riêng đi qua `src/lib/tint.ts`.

## Bản đồ ghi chú (`docs/notes/`)
| File | Nội dung |
|---|---|
| `theory.md` | Thư viện bài: `content/`, chỉ mục ảo + JSON từng bài, thẻ chủ đề/bài, trang chủ Lý thuyết, trang bài, Markup, quiz, ví dụ quét `::scan` |
| `kids-books.md` | Bộ Piano & Nhạc lý cho Trẻ em (ABRSM), khắc nhạc LilyPond `build.py`, `::ex`, `::sheet` |
| `lamar-books.md` | Ví dụ Jazz Theory Book (`figures.mjs`), Jazz Licks (`scripts/licks`), Solfège (`scripts/xuongam`) |
| `musicology.md` | Bản đồ âm nhạc `/musicology/ban-do`, bầu trời 3D `Sky3D`, chòm từng phần, trích dẫn |
| `curriculum.md` | Tủ sách, danh sách sách/giáo trình, trình đọc (`reader/`), ghi chú – Sổ nghiên cứu, trang tủ sách 2,5D, Android |
| `home.md` | Trang chủ `/home` (sân khấu tranh tách lớp, chương dính) và màn khoá |
| `brand.md` | Thương hiệu "Phòng hoà nhạc": lớp `.phn` (`src/phn.css`), Libre Bodoni + Manrope, lời chào theo giờ, trang đã áp dụng; **cấm đụng `/home` và bầu trời chòm sao** |
| `ui.md` | Theme, thương hiệu đen – vàng, điều hướng, ngăn kéo, View Transitions, hook hiệu ứng, âm thanh piano/máy nhịp, logo |
| `compose.md` | Trình soạn nhạc `/compose` (Verovio, giấy trắng, cử chỉ chạm, bảng công cụ nổi, mô hình ghi đè kiểu Sibelius) |
| `counterpoint.md` | Giải phức điệu `/counterpoint`: bảng luật đối chiếu giáo trình (bắt buộc / khuyến nghị / cần xác minh), miền tìm kiếm, ba trạng thái valid/unsat/unknown, bộ kiểm độc lập `verify.ts` |
| `features.md` | Bảng tính `/tools`, trang Solfège, Ủng hộ, tour hướng dẫn |
| `testing.md` | Test Playwright (Chromium + WebKit, chế độ không hiệu ứng), ngân sách dung lượng, CI chặn deploy |
| `sources.md` | Thư mục học: nguồn dựng lúc build, `curated.ts`, `[^id, tr. n]`, `::verify`, trang `/sources`, trích dẫn Chicago/APA/BibTeX |
| `terms.md` | Từ điển âm nhạc Lamar `/terms`: Grove 1904–1910 đủ 5 tập (`scripts/grove/`, dữ liệu sinh lúc build, luật viết tiếng Việt) + thuật ngữ đa ngữ: tên bài + nhãn Wikidata (không có TCVN), `scripts/terms/build.py`, `xl` trong chỉ mục, trang `/terms` |
| `explore.md` | Mạng tri thức `/explore`: `people.json` từ composers/pianists, ghép bản đồ + phân ngành, hồ sơ người, dòng thời gian |
| `research.md` | Bàn làm việc `/research`: đề tài (thẻ gom ghi chú), bản nháp có `[^id]`, xuất Markdown/Word chú thích Chicago, sao lưu |
| `workflow.md` | **Quy trình của Claude**: vòng một phiên, lệnh kiểm tra, thêm trang, dữ liệu riêng, script đọc thư viện, chụp ảnh, chờ CI, xuất tiểu luận PDF (`scripts/essay/`), bẫy công cụ |
| `decisions.md` | Quyết định Lamar đã chốt (giao diện, nội dung, bảo mật, văn bản học thuật) — tra trước khi hỏi |
| `brain.md` | Sổ tay tri thức `/brain` (second brain): ghi chú tự do, ngữ pháp liên kết `[[ ]]` `n:` `p:`, liên kết ngược, đồ thị, phân giải tên bài `keyIndex.ts` |
| `security.md` | Giấy phép, dòng bản quyền, kho mã hoá `vault.ts`/`secureStore.ts`, dấu kiểm PBKDF2, giới hạn thật của bảo mật |
| `analyze.md` | Phân tích tác phẩm `/analyze`: bộ máy (hợp âm DP, giọng Viterbi, nhãn Nga – Xô viết, nốt ngoài hợp âm, câu kết), đo độ đúng trên hợp xướng Bach, nhãn ghi vào MEI cho Verovio |
| `omr.md` | Thử OMR trong trình duyệt (oemer + onnxruntime-web): số đo tốc độ, độ đúng, vá cần làm — kết luận chưa dùng được |
| `journey.md` | Game nhập vai **Hành trình** `/hanh-trinh` (`src/features/journey/`): chương = thời kỳ, NPC hỏi → đọc bài, phiên toà sử gia, ảnh PD, luật viết chương |
| `thanh-ca.md` | Mục Thánh ca Việt Nam `thanhca` (52 bài `content/thanh-ca*.ts`), sách Nghiên cứu Thánh ca Việt Nam, tư liệu gốc `docs/research/thanh-ca/` |
| `library-content.md` | Danh sách các mục nội dung đã có |
| `thu-beethoven.md` | Sách **Thư của Beethoven**: nguồn (Wallace 1866 thứ tự, Nohl/Köchel 1865 nguyên văn Đức), quy ước dịch, khối `~ ` `/ ` trong Markup, tiến độ từng đợt |
| `knowledge.md` | Nền tảng tri thức `src/features/knowledge/`: mã thống nhất `a: w: s: ms: p: n: c: e: m:`, quan hệ hai chiều có nguồn gốc (thư viện / Wikidata / máy tính / nghiên cứu), `/graph`, Nguồn của tôi `/sources/cua-toi`, luận điểm – bằng chứng trong đề tài, IndexedDB `musicology-knowledge` có phiên bản lược đồ |
| `umk.md` | **UMK** — Trung tâm tri thức `/umk` (`src/umk/`): phân loại nối bản đồ âm nhạc học + mục thư viện + lĩnh vực UMRE, thuật ngữ (không gộp đồng nghĩa), sổ đăng ký sổ luật (UMRE lấy sổ luật từ đây), nguồn gốc thống nhất, ngữ cảnh suy luận → UMRE → bản ghi + khoảng trống; báo cáo `docs/umk/REPORT.md` |
| `../umre/*.md` | **UMRE** — lõi suy luận âm nhạc: `MASTER_SPECIFICATION.md` (trạng thái từng GĐ), biểu diễn `src/umre/repr/`, ngôn ngữ luật `rules/`, ràng buộc `constraints/`, tìm kiếm chung `search/`, lĩnh vực `domains/` (phức điệu, hoà âm, giai điệu – tiết tấu – kết cấu – hình thức – phong cách), kiểm chứng `validation/`, giải thích – bằng chứng `explain/` `evidence/`, điều phối `orchestration/` + `solvers/`, **đầu mối `api.ts`** + worker `runtime/` + phân tích `analysis/` (Wave C–D: `WAVE_C.md`, `WAVE_D.md`, hợp đồng `API.md`, thêm lĩnh vực `EXTENSION_GUIDE.md`, đo `BENCHMARKS.md` + `scripts/umre/bench.mjs`, kiểm chứng `ACADEMIC_VERIFICATION.md`), `KNOWN_LIMITATIONS.md`, `IMPLEMENTATION_LOG.md`, rà soát + kế hoạch `AUDIT_2026-11-23.md` |
| `../STATUS.md` | **Trạng thái hiện tại**: việc dở, chờ Lamar, đề xuất tiếp, số liệu nền |
| `../roadmap.md` | Lộ trình nâng cấp thành trung tâm tri thức cho nhà âm nhạc học (giai đoạn 0 – 6) |

Thời khoá biểu: `src/features/calendar`, `students`, `lessons`, `settings`, `search` (Dexie/IndexedDB, Zustand); route `/` và `/students` bọc `PrivateArea`; máy chưa có học viên tự nạp `data/seed-backup.json` (bản sao lưu thật, Lamar đồng ý công khai). Học viên mở từ nút "Học viên" trên thanh Thời khoá biểu.
