(function () {
  "use strict";
  var CFG = window.LAUNCHER_CONFIG;
  var enc = encodeURIComponent;

  // Môi trường cố định. open(p, text) trả về link cần mở cho nút "Mới".
  var ENVS = [
    { key: "chatgpt-chat", side: "gpt", short: "Chat", full: "ChatGPT Chat", kind: "gpt",
      missing: function (p) { return !p.chatgptUrl; },
      open: function (p) { return p.chatgptUrl || "https://chatgpt.com/"; } },
    { key: "chatgpt-codex", side: "gpt", short: "Codex", full: "ChatGPT Codex", kind: "codex",
      missing: function () { return false; },
      open: function (p) { return p.codexUrl || "https://chatgpt.com/codex"; } },
    { key: "claude-chat", side: "claude", short: "Chat", full: "Claude Chat", kind: "claude",
      missing: function (p) { return !p.claudeUrl; },
      open: function (p) { return p.claudeUrl || "https://claude.ai/new"; } },
    { key: "claude-web", side: "claude", short: "Code Web", full: "Claude Code Web", kind: "code",
      missing: function (p) { return !p.repo; },
      // Link chính thức: https://claude.ai/code/new?q=&repo=&branch= (mở app nếu đã cài)
      open: function (p, text) {
        var u = "https://claude.ai/code/new?q=" + enc(text);
        if (p.repo) { u += "&repo=" + enc(p.repo); if (p.branch) u += "&branch=" + enc(p.branch); }
        return u;
      } },
    { key: "claude-desktop", side: "claude", short: "Code Desktop", full: "Claude Code Desktop", kind: "code",
      desktopOnly: true,
      missing: function () { return false; },
      // Link chính thức của app Claude Desktop: claude://code/new?q=&folder=
      open: function (p, text) {
        var u = "claude://code/new?q=" + enc(text);
        if (p.desktopFolder) u += "&folder=" + enc(p.desktopFolder);
        return u;
      } },
    // Account Claude PHỤ: link mở trong trình duyệt/hồ sơ đang đăng nhập — trang không chọn được account.
    { key: "claude2-chat", side: "claude", short: "Phụ · Chat", full: "Claude phụ Chat", kind: "claude", extra: true,
      missing: function (p) { return !p.claude2Url; },
      open: function (p) { return p.claude2Url || "https://claude.ai/new"; } },
    { key: "claude2-web", side: "claude", short: "Phụ · Code Web", full: "Claude phụ Code Web", kind: "code", extra: true,
      missing: function (p) { return !p.repo; },
      open: function (p, text) {
        var u = "https://claude.ai/code/new?q=" + enc(text);
        if (p.repo) { u += "&repo=" + enc(p.repo); if (p.branch) u += "&branch=" + enc(p.branch); }
        return u;
      } }
  ];

  function buildPrompt(p, env, action) {
    var custom = p.prompts && p.prompts[env.key] && p.prompts[env.key][action];
    var tpl = custom || CFG.templates[env.kind][action];
    var vars = {
      label: "[" + p.id + " · " + env.full + "]",
      project: p.name, env: env.full,
      repo: p.repo || "(chưa ghi kho)", branch: p.branch || "(nhánh mặc định)",
      statusFile: p.statusFile || "tệp trạng thái/HANDOFF", reviewDir: p.reviewDir || "thư mục phản biện"
    };
    return tpl.replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; });
  }

  // Copy đồng bộ (giữ được "cú bấm" để mở link ngay sau), dự phòng Clipboard API.
  function copyText(text) {
    var ok = false;
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.top = "-1000px"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) { ok = false; }
    if (navigator.clipboard && window.isSecureContext) {
      // Ghi thêm bằng API chuẩn (không chờ), phòng khi execCommand không còn được hỗ trợ.
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return ok; });
    }
    return Promise.resolve(ok);
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3500);
  }

  function manualCopy(text) {
    var d = document.getElementById("manual");
    var ta = document.getElementById("manualText");
    ta.value = text;
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    ta.focus(); ta.select();
  }

  function onClick(btn, p, env, action) {
    var text = buildPrompt(p, env, action);
    var url = action === "new" ? env.open(p, text) : null;

    // Copy trước (phần đồng bộ chạy ngay), rồi mở link trong cùng cú bấm
    // để không bị chặn popup trên điện thoại.
    var copied = copyText(text);
    if (url) {
      if (url.indexOf("https://") === 0) window.open(url, "_blank", "noopener");
      else window.location.href = url; // claude:// → mở app Desktop
    }

    copied.then(function (ok) {
      if (!ok) { manualCopy(text); return; }
      btn.classList.add("done");
      setTimeout(function () { btn.classList.remove("done"); }, 1500);
      var note = "Đã copy " + "[" + p.id + " · " + env.full + "]. ";
      if (!url) note += "Dán vào cuộc chat đang làm rồi gửi.";
      else if (env.missing(p)) note += "Chưa ghi link/kho trong config.js: mở trang chung, anh tự chọn đúng dự án rồi dán.";
      else note += "Đã mở. Dán (nếu chưa điền sẵn) rồi gửi.";
      if (env.extra) note += " Kiểm tra đang đăng nhập account Claude PHỤ.";
      toast(note);
    });
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function render() {
    var root = document.getElementById("projects");
    CFG.projects.forEach(function (p, i) {
      var det = el("details", "project");
      det.setAttribute("name", "project"); // mở một dự án thì các dự án khác tự đóng
      if (i === 0) det.open = true;
      var sum = el("summary", null, p.name);
      var missing = [];
      if (!p.chatgptUrl) missing.push("link ChatGPT");
      if (!p.claudeUrl) missing.push("link Claude");
      if (!p.statusFile) missing.push("tệp trạng thái");
      if (!p.repo) missing.push("kho");
      if (missing.length) sum.appendChild(el("span", "warn", "chưa có " + missing.join(", ")));
      det.appendChild(sum);

      var cols = el("div", "cols");
      [["gpt", "ChatGPT"], ["claude", "Claude"]].forEach(function (s) {
        var col = el("section", "col " + s[0]);
        col.appendChild(el("h2", null, s[1]));
        ENVS.filter(function (e) { return e.side === s[0]; }).forEach(function (env) {
          var box = el("div", "env" + (env.desktopOnly ? " desktop-only" : "") + (env.extra ? " extra" : ""));
          box.appendChild(el("div", "env-name", env.short));
          var btns = el("div", "btns");
          [["continue", "Tiếp tục", "cont"], ["new", "Mới", "new"]].forEach(function (a) {
            var b = el("button", a[2], a[1]);
            b.type = "button";
            b.title = buildPrompt(p, env, a[0]);
            b.addEventListener("click", function () { onClick(b, p, env, a[0]); });
            btns.appendChild(b);
          });
          box.appendChild(btns);
          col.appendChild(box);
        });
        cols.appendChild(col);
      });
      det.appendChild(cols);
      root.appendChild(det);
    });
  }

  render();
})();
