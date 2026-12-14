# HST AI Launcher

Bảng nút trên GitHub Pages: mỗi dự án một hàng, hai cột ChatGPT | Claude, nút **Tiếp tục** / **Mới**.
Không backend, không database, không API key. Chỉ copy prompt và mở đúng trang.

## Dùng

| Nút | Làm gì |
|---|---|
| Tiếp tục | Chỉ copy prompt. Dán vào cuộc chat đang làm, gửi. |
| Mới | Copy prompt + mở đích. Dán (nếu chưa điền sẵn), gửi. |

Đích của nút **Mới**:

| Môi trường | Mở | Điền sẵn prompt? |
|---|---|---|
| ChatGPT Chat | `chatgptUrl` (Project) hoặc chatgpt.com | Không, dán tay |
| ChatGPT Codex | `codexUrl` hoặc chatgpt.com/codex | Không, dán tay |
| Claude Chat | `claudeUrl` (Project) hoặc claude.ai/new | Không, dán tay |
| Claude Code Web | `https://claude.ai/code/new?q=…&repo=…&branch=…` | Có (vẫn phải bấm gửi) |
| Claude Code Desktop | `claude://code/new?q=…&folder=…` (app Claude Desktop) | Có (vẫn phải bấm gửi). Ẩn trên điện thoại |

Link Claude theo tài liệu chính thức:
[Desktop](https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link),
[app điện thoại](https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link).
Không nền tảng nào mở được "cuộc chat đang dở" qua link chung, nên **Tiếp tục** không mở link.

## Luồng không copy tay (v0.2)

1. ChatGPT bấm **Tiếp tục** → ChatGPT đọc tệp trạng thái trên GitHub, phản biện, **tự ghi một tệp** vào thư mục phản biện (chỉ tệp đó).
2. Claude bấm **Tiếp tục** → Claude đọc tệp trạng thái + tệp phản biện mới, xử lý, đẩy GitHub, cập nhật "CHỜ: ...".
3. Lặp lại. Anh chỉ đọc kết quả và bấm. Mẫu instruction cần dán: [INSTRUCTION_MAU.md](INSTRUCTION_MAU.md).

Dòng **Phụ · Project** dành cho account Claude phụ (Project kiểu Claude Code: `claude.ai/code/project/...`). Trang không chọn được account:
mở trang launcher trong hồ sơ trình duyệt (Chrome profile) đang đăng nhập account phụ.

## Chống nhầm dự án

Mọi prompt mở đầu bằng nhãn `[<id> · <môi trường>]`, ví dụ `[AMS · Claude Chat]`.
Thêm một dòng vào instruction mỗi Project / CLAUDE.md / AGENTS.md:

> Tin nhắn có nhãn `[... · ...]` mà dự án không phải <TÊN DỰ ÁN> hoặc môi trường không đúng nơi này thì DỪNG, nêu lý do, không làm.

## Sửa

Chỉ sửa `config.js`: link Project, kho, nhánh, thư mục Desktop, mẫu prompt, thêm dự án.
**Trang công khai: không ghi API key, mật khẩu, token.**

## Bật GitHub Pages

Settings → Pages → Build and deployment → Source: *Deploy from a branch* → `main` / `(root)` → Save.
Khoảng 1 phút sau có link `https://<tài-khoản>.github.io/hst-ai-launcher/`.

- Laptop: đánh dấu trang (bookmark).
- Android: mở link bằng Chrome → ⋮ → *Thêm vào màn hình chính*.

## Cần thử trên máy thật

- Android: link Project ChatGPT / Claude mở thẳng vào app hay vào trình duyệt.
- Copy có chạy trên Chrome Android (nếu bị chặn, trang hiện ô để copy tay).
- Claude Desktop: lần đầu trình duyệt hỏi "Mở Claude?", chọn luôn cho phép.
