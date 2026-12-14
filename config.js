/*
 * HST AI Launcher — TỆP CẤU HÌNH DUY NHẤT
 * ----------------------------------------
 * Chỉ cần sửa tệp này. KHÔNG ghi API key, mật khẩu, token vào đây:
 * trang GitHub Pages ai có link cũng xem được.
 *
 * Mỗi dự án:
 *   id            nhãn ngắn, in ở đầu mọi prompt (AI dùng để kiểm đúng dự án)
 *   name          tên hiển thị
 *   chatgptUrl    link Project ChatGPT, dạng https://chatgpt.com/g/g-p-xxxx/project
 *                 (để trống → mở https://chatgpt.com, anh tự chọn Project)
 *   codexUrl      link Codex (để trống → https://chatgpt.com/codex)
 *   claudeUrl     link Project Claude, dạng https://claude.ai/project/<mã>
 *                 (để trống → mở https://claude.ai/new, anh tự chọn Project)
 *   repo          kho GitHub dạng owner/ten-kho (Claude Code Web tự chọn kho)
 *   branch        nhánh làm việc (Claude Code Web tự chọn nhánh)
 *   desktopFolder thư mục dự án trên laptop, đường dẫn đầy đủ, ví dụ
 *                 C:\\Users\\Anh\\HeSinhThai  (nhớ gõ \\ hai lần). Để trống được.
 *   prompts       (tuỳ chọn) prompt riêng, ghi đè mẫu chung bên dưới, ví dụ:
 *                 prompts: { "claude-chat": { new: "..." } }
 *
 * Thêm dự án mới: chép một khối { ... } và sửa.
 */
window.LAUNCHER_CONFIG = {
  projects: [
    { id: "AMS",         name: "AMS",          chatgptUrl: "", codexUrl: "", claudeUrl: "", repo: "", branch: "", desktopFolder: "" },
    { id: "ARS",         name: "ARS",          chatgptUrl: "", codexUrl: "", claudeUrl: "", repo: "", branch: "", desktopFolder: "" },
    { id: "HST",         name: "HST",          chatgptUrl: "", codexUrl: "", claudeUrl: "", repo: "thanhdien0101/HeSinhThai", branch: "", desktopFolder: "" },
    { id: "HST-KETOAN",  name: "HST-Kế toán",  chatgptUrl: "", codexUrl: "", claudeUrl: "", repo: "", branch: "", desktopFolder: "" },
    { id: "HST-IAMS",    name: "HST-IAMS",     chatgptUrl: "", codexUrl: "", claudeUrl: "", repo: "", branch: "", desktopFolder: "" }
  ],

  /*
   * Mẫu prompt chung. Biến được thay tự động:
   *   {label}  [<id> · <môi trường>]     {project} tên dự án   {env} tên môi trường
   *   {repo}   kho                        {branch}  nhánh
   * "continue" = nút Tiếp tục, "new" = nút Mới.
   */
  templates: {
    chat: {
      continue:
        "{label} Tiếp tục công việc trong phiên này.\n" +
        "- Trước khi làm: nhãn trên phải đúng dự án {project} và môi trường {env} theo instruction của bạn. Sai dự án, sai vai trò hoặc sai môi trường thì DỪNG, nêu rõ lý do, không làm.\n" +
        "- Làm bước kế tiếp theo kết quả lượt trước. Thiếu thông tin thì hỏi, không tự suy đoán.",
      new:
        "{label} Phiên mới.\n" +
        "1. Đối chiếu nhãn trên với instruction của Project. Sai dự án {project}, sai vai trò hoặc sai môi trường {env} thì DỪNG, nêu rõ lý do, không làm.\n" +
        "2. Đọc instruction, tài liệu nền và HANDOFF (nếu có).\n" +
        "3. Tóm tắt trạng thái hiện tại trong tối đa 5 dòng, rồi hỏi tôi việc tiếp theo. Thiếu thông tin thì hỏi, không tự suy đoán."
    },
    code: {
      continue:
        "{label} Tiếp tục công việc trong phiên này.\n" +
        "- Trước khi làm: nhãn trên phải đúng dự án {project}, môi trường {env}, kho {repo}. Sai thì DỪNG, nêu rõ lý do, không làm.\n" +
        "- Làm bước kế tiếp theo kết quả lượt trước. Thiếu thông tin thì hỏi, không tự suy đoán.",
      new:
        "{label} Phiên mới — kho {repo}, nhánh {branch}.\n" +
        "1. Kiểm tra đang ở đúng kho/nhánh trên và đối chiếu nhãn với CLAUDE.md hoặc AGENTS.md. Sai dự án, sai vai trò hoặc sai môi trường thì DỪNG, nêu rõ lý do, không làm.\n" +
        "2. Đọc CLAUDE.md hoặc AGENTS.md, tài liệu nền và HANDOFF (nếu có).\n" +
        "3. Báo trạng thái kho trong tối đa 5 dòng và đề xuất bước kế. Chưa sửa code khi tôi chưa duyệt. Thiếu thông tin thì hỏi, không tự suy đoán."
    }
  }
};
