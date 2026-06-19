# CẦN ĐIỀN — danh sách placeholder phải thay trước khi nộp

Trang đã chạy được ngay, nhưng còn các chỗ để trống/placeholder dưới đây.
Phần lớn là dữ liệu thật của **bạn** (CV) — không được bịa.

Mọi vị trí dòng tính theo `bai1-responsive/index.html` (trừ khi ghi rõ file khác).

## 1. Thông tin sinh viên (CV) — bắt buộc, dùng để chống nộp bài hộ

| Placeholder | File · dòng | Điền gì |
|-------------|-------------|---------|
| `[HO_TEN]`  | index.html · 347 | Họ và tên đầy đủ |
| `[MSSV]`    | index.html · 348 | Mã số sinh viên |
| `[EMAIL]`   | index.html · 349 | Email (nên dùng mail trường) |
| `[KINH_NGHIEM_WEB]` | index.html · 379 | Kinh nghiệm làm Web thật: dự án, công nghệ, vai trò |
| `[SO_THICH]` | index.html · 382 | Sở thích cá nhân |

## 2. Thông tin môn học — ĐÃ ĐIỀN ✅

3 trường `[SIS_MO_TA_VI]`, `[SIS_MO_TA_EN]`, `[SIS_SACH_THAM_KHAO]` đã được điền
bằng nội dung lấy từ **đề cương IT4409 bản 2025.08.06** (mô tả học phần VI/EN + tài liệu tham khảo).

> Bạn chỉ cần mở SIS đối chiếu lại lần cuối phòng khi trường cập nhật phiên bản đề cương mới hơn.

## 3. Ảnh thật

| Việc | File · dòng | Ghi chú |
|------|-------------|---------|
| Ảnh chân dung CV | `img/avatar.jpg` (400px) và `img/avatar-200.jpg` (200px) — tham chiếu tại index.html · 340–341 | Thay 2 file ảnh, **giữ nguyên tên** để `srcset` chạy đúng |
| Ảnh các bài viết | thư mục `img/` — các bộ `*-400/800/1200.jpg` | Hiện là ảnh placeholder. Muốn điểm đẹp thì thay bằng ảnh thật, **giữ đủ 3 cỡ và đúng tên** trong `srcset`. Tìm comment `<!-- TODO: thay bằng ảnh ... -->` trong index.html |
| Ảnh quảng cáo (AD) | thư mục `img/` — các bộ `ad-*-240/480.jpg` | Thay bằng banner thật nếu muốn; nhớ giữ 2 cỡ. Link AD đã trỏ tới trang thật liên quan (freeCodeCamp, W3Schools, MDN, Smashing Magazine, VietnamWorks) — đổi sang link khác tuỳ ý |

## 4. Tuỳ chọn — nên sửa cho khớp thực tế

| Việc | File · dòng |
|------|-------------|
| Email + địa chỉ liên hệ ở footer (đang là mẫu) | index.html · 409 |

---

### Mẹo tìm nhanh
- Trong VS Code bấm `Ctrl+Shift+F`, tìm chuỗi `[HO_TEN]` để nhảy tới từng chỗ.
- Tìm `TODO:` để thấy mọi chỗ nhắc thay ảnh.
- Số dòng có thể lệch nhẹ sau khi bạn chỉnh sửa — cứ tìm theo placeholder cho chắc.
