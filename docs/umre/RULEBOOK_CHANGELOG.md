# Lịch sử phiên bản sổ luật

Kết quả cũ ghi phiên bản sổ luật đã dùng (trong `UnifiedResult.rulebook`, `ValidationResult.rulebook` và dấu vân). Muốn dựng lại: lấy commit tương ứng.

## `counterpoint.strict.pham-tu-huong-1991`
- **1** (Wave B, 23/11/2026, đến commit `2257153`): 34 luật (17 bắt buộc) từ bảng kiểm toán 17/11; 2 ngoại lệ, 2 định nghĩa.
- **2** (Wave C–D, 23/11/2026): thêm tên, logic đánh giá, trọng số luật mềm, 3 mục `permitted`, 6 mục `ambiguous` (mục "Còn mở"). **Đổi cách áp**: ngoại lệ nốt đen chuẩn bị (`quarter-prep`) áp cả ở bản biến thể (v1: bộ kiểm luật chỉ áp ở nguyên thể — lỗi, lộ ra khi nối trang phức điệu). Không thêm hay bỏ luật.
- **3** (1/12/2026): nốt thêu phải trở về **đúng nốt cũ** (Thí dụ 26; Rimsky-Korsakov § 68); nốt sớm phải đứng trước chính nốt ấy **ở phách sau** (Thí dụ 27); `dis-both` (hai bè cùng đánh nốt mới vào quãng nghịch) thành **bắt buộc**: chỉ được khi cả hai là nốt trang trí đi ngược hướng (Lamar chốt, theo Rimsky-Korsakov § 65) hoặc là giải quyết lướt ở biến thể; dẫn kèm nguồn `rimsky-korsakov-1886` cho các dạng nghịch phách nhẹ (giáo trình: "về cơ bản như trong hoà âm"). Cùng đợt, `rules.ts`/`verify.ts` khớp lại với bộ luật UMRE ở hai chỗ lộ ra khi máy sinh đề ra lời giải khác: nhịp 4/2 nốt trắng chấm dôi không vắt qua giữa ô; giải quyết có trang trí — bè tự do đứng yên khi nốt nghịch nhảy ("thuận với nốt tự do", tr. 13). 34 luật (19 bắt buộc).

## `harmony.four-part.rimsky-korsakov-1886`
- **1** (Wave B): 7 luật bốn bè (hợp âm, thế gốc, nhân đôi, khoảng cách, song song, quãng tăng, chéo bè).
- **2** (Wave C): + § 11 (tr. 21) bè trên không quá quãng 3, quan hệ quãng 2; + § 13 (tr. 23), tr. 24 – 25 cho bài phối hoà âm (chỉ hợp âm chính, mở – kết bằng I, nhảy thì giữ hợp âm, âm dẫn đi lên, không V → IV; khuyến nghị: nốt lặp đổi hợp âm / cách xếp, không giữ hợp âm từ phách nhẹ sang mạnh, bass không nhảy 4/5 hai lần cùng hướng); 1 `permitted` (chủ cuối thiếu quãng 5 — chưa cài), 1 `ambiguous`. Luật chọn hợp âm không áp cho bài có hợp âm cho sẵn.
