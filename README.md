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
