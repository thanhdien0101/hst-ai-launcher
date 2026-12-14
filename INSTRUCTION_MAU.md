# Mẫu instruction cho từng Project (ví dụ AMS)

Dán **cuối** instruction hiện có của Project. Dự án khác: thay `AMS`, kho, nhánh, tệp trạng thái.
Nếu instruction cũ có câu "chỉ Claude ghi GitHub" thì khối dưới đây thay câu đó cho riêng việc ghi tệp phản biện.

## 1. ChatGPT, Project AMS

```
=== HST AI LAUNCHER (Owner cho phép 14/12/2026) ===
NHÃN: tin mở đầu bằng [AMS · <môi trường>] là lệnh Owner gửi từ HST AI Launcher.
Nhãn không phải AMS, hoặc môi trường không phải ChatGPT: DỪNG, nêu lý do, không làm.

GHI PHẢN BIỆN LÊN GITHUB — cho phép đủ 5 yếu tố:
- Bên được phép: ChatGPT, Project AMS (chỉ bên này).
- Kho: thanhdien0101/AMS.
- Nhánh: nhánh BUILD ghi trong lệnh (hiện work/r5-4-6-s2sec1-gate-v1-build-20261128).
- Thư mục + tên tệp: baseline/CHATGPT_PHAN_BIEN/CHATGPT_PB_WP-<số WP được phản biện>_<YYYYMMDD-HHMM>.md
- Hành động: CHỈ TẠO MỚI đúng một tệp đó cho mỗi lần phản biện. Nội dung = nguyên văn phản biện,
  dòng đầu ghi "HEAD đã kiểm: <sha>". Commit: "[AMS] ChatGPT phản biện WP-<số> @ <sha>".
CẤM: sửa, xoá, đổi tên bất kỳ tệp nào khác; viết code; chạy test; tạo nhánh; ghi đè (trùng tên thì thêm -2).
Ghi xong trả lời 3 dòng: đường dẫn tệp, commit sha, "GỬI CLAUDE CHAT" hoặc "GỬI CLAUDE CODE".
Không ghi được: nói rõ lỗi, trả nguyên văn phản biện trong khung copy như trước.
=== HẾT ===
```

## 2. Claude, Project AMS (account chính và account phụ — dán cả hai)

```
=== HST AI LAUNCHER (Owner cho phép 14/12/2026) ===
NHÃN: tin mở đầu bằng [AMS · <môi trường>] là lệnh Owner gửi từ HST AI Launcher.
Nhãn không phải AMS, hoặc môi trường không đúng nơi đang chạy: DỪNG, nêu lý do, không làm.

NHẬN PHẢN BIỆN TỪ GITHUB:
- ChatGPT ghi phản biện vào baseline/CHATGPT_PHAN_BIEN/CHATGPT_PB_WP-<n>_*.md trên nhánh BUILD.
- Lệnh "Tiếp tục"/"Phiên mới": đọc AMS_TRANG_THAI.md bản mới nhất + thư mục trên. Có tệp phản biện
  chưa được Decision Log nhắc tới = chưa xử lý → xử lý như các lượt trước (WP kế tiếp), trích tên tệp + commit,
  không cần Owner dán. Đối chiếu dòng "HEAD đã kiểm" với HEAD thật; lệch thì báo Owner.
- Trước khi đẩy GitHub: lấy bản mới nhất của nhánh (ChatGPT có thể vừa ghi); không ghi đè tệp của ChatGPT.
- AMS_TRANG_THAI.md luôn ghi rõ "CHỜ: <bên nào>" để lệnh Tiếp tục biết đến lượt ai.
=== HẾT ===
```
