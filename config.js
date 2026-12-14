/*
 * HST AI Launcher — TỆP CẤU HÌNH DUY NHẤT
 * ----------------------------------------
 * Chỉ cần sửa tệp này. KHÔNG ghi API key, mật khẩu, token vào đây:
 * trang GitHub Pages ai có link cũng xem được.
 *
 * Mỗi dự án:
 *   id            nhãn ngắn, in ở đầu mọi prompt (AI dùng để kiểm đúng dự án)
 *   name          tên hiển thị
 *   chatgptUrl    link Project ChatGPT: https://chatgpt.com/g/g-p-xxxx/project
 *   codexUrl      link Codex (để trống → https://chatgpt.com/codex)
 *   claudeUrl     link Project Claude account CHÍNH: https://claude.ai/project/<mã>
 *   claude2Url    link Project của account Claude PHỤ (dạng https://claude.ai/code/project/chan_xxx,
 *                 bỏ phần ?thread=...). Mở trong hồ sơ trình duyệt đang đăng nhập account phụ.
 *   repo          kho GitHub owner/ten-kho
 *   branch        nhánh làm việc hiện hành (đổi nhánh thì sửa ở đây)
 *   statusFile    tệp trạng thái AI đọc đầu tiên (ví dụ AMS_TRANG_THAI.md)
 *   reviewDir     thư mục ChatGPT ghi tệp phản biện
 *   desktopFolder thư mục dự án trên laptop (C:\\Users\\...\\AMS — gõ \\ hai lần). Để trống được.
 *   prompts       (tuỳ chọn) prompt riêng ghi đè mẫu chung: prompts: { "claude-chat": { new: "..." } }
 *
 * Để trống link → nút mở trang chung, trang hiện ghi chú "chưa có link".
 * Thêm dự án mới: chép một khối { ... } và sửa.
 */
window.LAUNCHER_CONFIG = {
  projects: [
    {
      id: "AMS", name: "AMS",
      chatgptUrl: "https://chatgpt.com/g/g-p-6b02df023dbc8191afcc35fbc29957eb-ams/project",
      codexUrl: "",
      claudeUrl: "https://claude.ai/project/01a20340-b7a9-7223-ae7b-5bfa3ca301c5",
      claude2Url: "https://claude.ai/code/project/chan_012ncbXo1zoohYZnBGf5cTJn",
      repo: "thanhdien0101/AMS",
      branch: "work/r5-4-6-s2sec1-gate-v1-build-20261128",
      statusFile: "AMS_TRANG_THAI.md",
      reviewDir: "baseline/CHATGPT_PHAN_BIEN",
      desktopFolder: ""
    },
    { id: "ARS",        name: "ARS",         chatgptUrl: "", codexUrl: "", claudeUrl: "", claude2Url: "", repo: "", branch: "", statusFile: "", reviewDir: "", desktopFolder: "" },
    { id: "HST",        name: "HST",         chatgptUrl: "", codexUrl: "", claudeUrl: "", claude2Url: "", repo: "thanhdien0101/HeSinhThai", branch: "", statusFile: "", reviewDir: "", desktopFolder: "" },
    { id: "HST-KETOAN", name: "HST-Kế toán", chatgptUrl: "", codexUrl: "", claudeUrl: "", claude2Url: "", repo: "", branch: "", statusFile: "", reviewDir: "", desktopFolder: "" },
    { id: "HST-IAMS",   name: "HST-IAMS",    chatgptUrl: "", codexUrl: "", claudeUrl: "", claude2Url: "", repo: "", branch: "", statusFile: "", reviewDir: "", desktopFolder: "" }
  ],

  /*
   * Mẫu prompt chung. Biến thay tự động:
   *   {label} [<id> · <môi trường>]   {project} {env} {repo} {branch} {statusFile} {reviewDir}
   * gpt = ChatGPT Chat (phản biện, chỉ ghi tệp phản biện)
   * codex = ChatGPT Codex     claude = Claude Chat (chính/phụ)     code = Claude Code Web/Desktop
   */
  templates: {
    gpt: {
      continue:
        "{label} Tiếp tục.\n" +
        "1. Nhãn phải đúng dự án {project}, môi trường {env}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc {statusFile} bản mới nhất trên {repo}, nhánh {branch}. Không phải lượt ChatGPT thì DỪNG, nói đang chờ bên nào.\n" +
        "3. Phản biện đúng việc ghi trong đó: ngắn gọn, có lý do. Không sửa code, không chạy gì.\n" +
        "4. GHI kết quả lên GitHub theo quy tắc GHI PHẢN BIỆN trong instruction (chỉ tạo mới một tệp trong {reviewDir}/).\n" +
        "5. Trả lời trong chat: đường dẫn tệp, commit, và \"GỬI CLAUDE CHAT\" hoặc \"GỬI CLAUDE CODE\". Không ghi được thì nói rõ lỗi và trả nguyên văn trong khung copy.",
      new:
        "{label} Phiên mới.\n" +
        "1. Nhãn phải đúng dự án {project}, môi trường {env}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc instruction Project, rồi {statusFile} bản mới nhất trên {repo}, nhánh {branch}.\n" +
        "3. Nếu đang chờ ChatGPT: làm như lệnh Tiếp tục (phản biện, ghi tệp vào {reviewDir}/, báo tệp + commit). Nếu không: tóm tắt trạng thái tối đa 5 dòng, nói đang chờ bên nào."
    },
    codex: {
      continue:
        "{label} Tiếp tục.\n" +
        "1. Nhãn phải đúng dự án {project}, môi trường {env}, kho {repo}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc {statusFile} bản mới nhất trên nhánh {branch} và AGENTS.md. Không có việc giao cho Codex thì DỪNG, nói đang chờ bên nào.\n" +
        "3. Làm đúng việc giao, không mở rộng phạm vi. Thiếu thông tin thì hỏi.",
      new:
        "{label} Phiên mới — kho {repo}, nhánh {branch}.\n" +
        "1. Nhãn phải đúng dự án {project}, môi trường {env}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc AGENTS.md, {statusFile}. Báo trạng thái tối đa 5 dòng và việc nào đang giao cho Codex. Chưa sửa gì khi Owner chưa duyệt."
    },
    claude: {
      continue:
        "{label} Tiếp tục.\n" +
        "1. Nhãn phải đúng dự án {project}, môi trường {env}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc {statusFile} bản mới nhất trên {repo}, nhánh {branch}, và thư mục {reviewDir}/.\n" +
        "3. Có tệp phản biện ChatGPT chưa xử lý: xử lý như các lượt trước (WP kế tiếp), trích tệp + commit, Owner không cần dán.\n" +
        "4. Không có: làm bước kế ghi trong {statusFile}. Không phải lượt của bạn thì DỪNG, nói đang chờ bên nào. Thiếu thông tin thì hỏi.\n" +
        "5. Trước khi đẩy GitHub: lấy bản mới nhất của nhánh (ChatGPT có thể vừa ghi).",
      new:
        "{label} Phiên mới.\n" +
        "1. Nhãn phải đúng dự án {project}, môi trường {env}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc instruction Project, {statusFile} bản mới nhất trên {repo}, nhánh {branch}, mục cuối Decision Log, thư mục {reviewDir}/.\n" +
        "3. Báo trạng thái tối đa 5 dòng: đang ở WP nào, đang chờ ai, có phản biện ChatGPT chưa xử lý không. Rồi làm như lệnh Tiếp tục nếu đến lượt bạn."
    },
    code: {
      continue:
        "{label} Tiếp tục.\n" +
        "1. Nhãn phải đúng dự án {project}, môi trường {env}, kho {repo}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc {statusFile} bản mới nhất trên nhánh {branch} và {reviewDir}/. Làm bước kế dành cho {env}; không phải lượt của bạn thì DỪNG.\n" +
        "3. Thiếu thông tin thì hỏi, không tự suy đoán.",
      new:
        "{label} Phiên mới — kho {repo}, nhánh {branch}.\n" +
        "1. Kiểm đúng kho/nhánh; nhãn phải đúng dự án {project}, môi trường {env}; sai thì DỪNG, nêu lý do.\n" +
        "2. Đọc CLAUDE.md, {statusFile}, mục cuối Decision Log, {reviewDir}/.\n" +
        "3. Báo trạng thái tối đa 5 dòng, đề xuất bước kế. Chưa sửa code khi Owner chưa duyệt."
    }
  }
};
