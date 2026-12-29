# PhungVu-MD

Kho bài giảng Markdown (mỗi thư mục là một mã lễ: `1010-A`, `5321-I-II`, `82612`…) và trang tìm kiếm `baigiang.html`.

## Gợi ý bài giảng (đã soạn xong)
Dàn ý của 591 mã lễ nằm ở `AI-DAN-Y/OUTPUT/<mã>/goi-y.json`. Công cụ soạn đã được gỡ (ngày 2026-12-29), không soạn thêm. Cần lại thì lấy từ lịch sử git.

## Luôn luôn
- `baigiang.html` được tạo tự động: `node TIM-KIEM/dong-goi-html.mjs --goi-y --ra baigiang.html` (chỉ khi cần đóng gói lại). Không sửa tay.
- Không sửa file Markdown bài giảng. Không push khi người dùng chưa yêu cầu.
- Ghi file tiếng Việt bằng UTF-8 (công cụ Write / Node), không ghi qua PowerShell.
