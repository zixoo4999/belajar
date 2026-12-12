(function () {
  "use strict";

  const { MODULES, LESSONS, GLOSSARY, PLAYGROUND_TEMPLATES } = window.KodeNolData;
  const { runJavaScript, renderWebPreview } = window.KodeNolSandbox;

  const STORAGE_KEY = "kodenol_state_v1";

  const defaultState = {
    completedIds: [],
    currentLessonId: LESSONS[0].id,
    theme: "dark",
    drafts: {}
  };

  let state = loadState();
  let activeWebFile = "html";
  let activeOutputTab = "console";
  let currentLessonIndex = 0;

  // DOM References
  const el = {
    navPills: document.querySelectorAll(".nav-pill"),
    views: {
      home: document.getElementById("view-home"),
      learn: document.getElementById("view-learn"),
      playground: document.getElementById("view-playground"),
      glossary: document.getElementById("view-glossary")
    },
    brandLink: document.getElementById("brand-link"),
    startBtn: document.getElementById("start-learning-btn"),
    openPgBtn: document.getElementById("open-playground-btn"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    headerXp: document.getElementById("header-xp"),
    headerProgress: document.getElementById("header-progress"),
    roadmapGrid: document.getElementById("roadmap-grid"),

    // Sidebar
    menuToggle: document.getElementById("menu-toggle"),
    closeSidebar: document.getElementById("close-sidebar"),
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    sidebarSummary: document.getElementById("sidebar-summary"),
    overallBarFill: document.getElementById("overall-bar-fill"),
    curriculumNav: document.getElementById("curriculum-nav"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),

    // Lesson Pane
    moduleBadge: document.getElementById("lesson-module-badge"),
    statusBadge: document.getElementById("lesson-status-badge"),
    lessonTitle: document.getElementById("lesson-title"),
    lessonSubtitle: document.getElementById("lesson-subtitle"),
    lessonBody: document.getElementById("lesson-body"),
    quizBox: document.getElementById("quiz-box"),
    quizQuestion: document.getElementById("quiz-question"),
    quizOptions: document.getElementById("quiz-options"),
    quizFeedback: document.getElementById("quiz-feedback"),
    missionXp: document.getElementById("mission-xp"),
    missionInstruction: document.getElementById("mission-instruction"),
    missionChecklist: document.getElementById("mission-checklist"),
    prevLessonBtn: document.getElementById("prev-lesson-btn"),
    nextLessonBtn: document.getElementById("next-lesson-btn"),

    // Editor Pane
    editorModeLabel: document.getElementById("editor-mode-label"),
    hintBtn: document.getElementById("hint-btn"),
    solutionBtn: document.getElementById("solution-btn"),
    resetCodeBtn: document.getElementById("reset-code-btn"),
    hintBanner: document.getElementById("hint-banner"),
    lessonFileTabs: document.getElementById("lesson-file-tabs"),
    fileTabBtns: document.querySelectorAll(".file-tab"),
    lineNumbers: document.getElementById("line-numbers"),
    codeInput: document.getElementById("lesson-code-input"),
    runCodeBtn: document.getElementById("run-code-btn"),
    checkAnswerBtn: document.getElementById("check-answer-btn"),
    checkResult: document.getElementById("check-result"),
    tabConsole: document.getElementById("tab-console"),
    tabPreview: document.getElementById("tab-preview"),
    clearConsoleBtn: document.getElementById("clear-console-btn"),
    consoleOutput: document.getElementById("console-output"),
    webPreview: document.getElementById("web-preview"),

    // Playground
    templateSelect: document.getElementById("template-select"),
    pgRunBtn: document.getElementById("pg-run-btn"),
    pgHtml: document.getElementById("pg-html"),
    pgCss: document.getElementById("pg-css"),
    pgJs: document.getElementById("pg-js"),
    pgIframe: document.getElementById("pg-iframe"),
    pgConsole: document.getElementById("pg-console"),
    pgClearConsole: document.getElementById("pg-clear-console"),

    // Glossary
    glossarySearch: document.getElementById("glossary-search"),
    glossaryGrid: document.getElementById("glossary-grid")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneCompat(defaultState);
      const parsed = JSON.parse(raw);
      return {
        completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
        currentLessonId: parsed.currentLessonId || LESSONS[0].id,
        theme: parsed.theme === "light" ? "light" : "dark",
        drafts: parsed.drafts && typeof parsed.drafts === "object" ? parsed.drafts : {}
      };
    } catch (_) {
      return structuredCloneCompat(defaultState);
    }
  }

  function structuredCloneCompat(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors in restricted browsers
    }
  }

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      el.themeIcon.textContent = "🌙";
    } else {
      document.documentElement.removeAttribute("data-theme");
      el.themeIcon.textContent = "☀️";
    }
  }

  function calculateTotalXp() {
    return LESSONS.reduce((sum, lesson) => {
      return state.completedIds.includes(lesson.id) ? sum + lesson.xp : sum;
    }, 0);
  }

  function updateProgressUI() {
    const completedCount = state.completedIds.length;
    const total = LESSONS.length;
    const pct = Math.round((completedCount / total) * 100);

    el.headerXp.textContent = calculateTotalXp() + " XP";
    el.headerProgress.textContent = completedCount + "/" + total;
    el.sidebarSummary.textContent = completedCount + " dari " + total + " selesai (" + pct + "%)";
    el.overallBarFill.style.width = pct + "%";
  }

  function switchView(viewName) {
    Object.keys(el.views).forEach((key) => {
      el.views[key].classList.toggle("active", key === viewName);
    });
    el.navPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.view === viewName);
    });
    closeMobileSidebar();
    if (viewName === "playground" && !el.pgIframe.srcdoc) {
      loadPlaygroundTemplate(el.templateSelect.value);
    }
  }

  function renderRoadmap() {
    el.roadmapGrid.innerHTML = "";
    MODULES.forEach((mod) => {
      const modLessons = LESSONS.filter((l) => l.moduleId === mod.id);
      const doneInMod = modLessons.filter((l) => state.completedIds.includes(l.id)).length;

      const card = document.createElement("article");
      card.className = "roadmap-card";
      card.innerHTML = `
        <span class="roadmap-badge">${mod.badge}</span>
        <h3>${mod.title}</h3>
        <p>${mod.description}</p>
        <div class="roadmap-meta">
          <span>${doneInMod}/${modLessons.length} pelajaran selesai</span>
          <button class="btn btn-secondary btn-sm">Buka Modul →</button>
        </div>
      `;

      card.querySelector("button").addEventListener("click", () => {
        const firstIncomplete = modLessons.find((l) => !state.completedIds.includes(l.id));
        const target = firstIncomplete || modLessons[0];
        if (target) {
          openLesson(target.id);
          switchView("learn");
        }
      });

      el.roadmapGrid.appendChild(card);
    });
  }

  function renderSidebar() {
    el.curriculumNav.innerHTML = "";

    MODULES.forEach((mod) => {
      const group = document.createElement("div");
      group.className = "module-group";

      const title = document.createElement("div");
      title.className = "module-title";
      title.textContent = mod.badge + " • " + mod.title;
      group.appendChild(title);

      LESSONS.filter((l) => l.moduleId === mod.id).forEach((lesson) => {
        const isDone = state.completedIds.includes(lesson.id);
        const isActive = lesson.id === state.currentLessonId;

        const btn = document.createElement("button");
        btn.className = "lesson-nav-item" + (isDone ? " done" : "") + (isActive ? " active" : "");
        btn.innerHTML = `
          <span class="lesson-check">${isDone ? "✓" : ""}</span>
          <span>${lesson.title}</span>
        `;
        btn.addEventListener("click", () => {
          openLesson(lesson.id);
          closeMobileSidebar();
        });
        group.appendChild(btn);
      });

      el.curriculumNav.appendChild(group);
    });
  }

  function getLessonDraft(lesson) {
    const saved = state.drafts[lesson.id];
    if (lesson.mode === "js") {
      return typeof saved === "string" ? saved : lesson.starterCode;
    }
    const base = lesson.starterFiles || { html: "", css: "", js: "" };
    if (saved && typeof saved === "object") {
      return {
        html: typeof saved.html === "string" ? saved.html : base.html,
        css: typeof saved.css === "string" ? saved.css : base.css,
        js: typeof saved.js === "string" ? saved.js : base.js
      };
    }
    return { html: base.html, css: base.css, js: base.js };
  }

  function saveCurrentEditorToDraft() {
    const lesson = LESSONS[currentLessonIndex];
    if (!lesson) return;
    if (lesson.mode === "js") {
      state.drafts[lesson.id] = el.codeInput.value;
    } else {
      const current = getLessonDraft(lesson);
      current[activeWebFile] = el.codeInput.value;
      state.drafts[lesson.id] = current;
    }
    saveState();
  }

  function updateLineNumbers() {
    const lines = el.codeInput.value.split("\n").length;
    const nums = [];
    for (let i = 1; i <= lines; i++) {
      nums.push(i);
    }
    el.lineNumbers.textContent = nums.join("\n");
  }

  function setOutputTab(tab) {
    activeOutputTab = tab;
    const showConsole = tab === "console";
    el.tabConsole.classList.toggle("active", showConsole);
    el.tabPreview.classList.toggle("active", !showConsole);
    el.consoleOutput.classList.toggle("hidden", !showConsole);
    el.webPreview.classList.toggle("hidden", showConsole);
  }

  function clearConsole(container, placeholderText) {
    container.innerHTML = "";
    if (placeholderText) {
      const div = document.createElement("div");
      div.className = "console-placeholder";
      div.textContent = placeholderText;
      container.appendChild(div);
    }
  }

  function appendConsoleLine(container, text, type) {
    const placeholder = container.querySelector(".console-placeholder");
    if (placeholder) placeholder.remove();

    const line = document.createElement("div");
    line.className = "console-line" + (type ? " " + type : "");
    line.textContent = (type === "error" ? "✖ " : "> ") + text;
    container.appendChild(line);
    container.scrollTop = container.scrollHeight;
  }

  function renderQuiz(lesson) {
    if (!lesson.quiz) {
      el.quizBox.classList.add("hidden");
      return;
    }
    el.quizBox.classList.remove("hidden");
    el.quizQuestion.textContent = lesson.quiz.question;
    el.quizOptions.innerHTML = "";
    el.quizFeedback.className = "quiz-feedback hidden";
    el.quizFeedback.textContent = "";

    lesson.quiz.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        const allBtns = el.quizOptions.querySelectorAll(".quiz-opt");
        allBtns.forEach((b) => b.classList.remove("correct", "wrong"));

        if (idx === lesson.quiz.correctIndex) {
          btn.classList.add("correct");
          el.quizFeedback.className = "quiz-feedback correct";
          el.quizFeedback.textContent = "✓ " + lesson.quiz.explanation;
        } else {
          btn.classList.add("wrong");
          el.quizFeedback.className = "quiz-feedback wrong";
          el.quizFeedback.textContent = "Belum tepat. Coba perhatikan kembali materinya ya!";
        }
      });
      el.quizOptions.appendChild(btn);
    });
  }

  function openLesson(lessonId) {
    const idx = LESSONS.findIndex((l) => l.id === lessonId);
    currentLessonIndex = idx >= 0 ? idx : 0;
    const lesson = LESSONS[currentLessonIndex];
    state.currentLessonId = lesson.id;
    saveState();

    const mod = MODULES.find((m) => m.id === lesson.moduleId);
    const isDone = state.completedIds.includes(lesson.id);

    el.moduleBadge.textContent = mod ? mod.badge + " • " + mod.title : "Modul";
    el.statusBadge.textContent = isDone ? "Selesai ✓" : "Belum Selesai";
    el.statusBadge.classList.toggle("done", isDone);
    el.lessonTitle.textContent = lesson.title;
    el.lessonSubtitle.textContent = lesson.subtitle;
    el.lessonBody.innerHTML = lesson.bodyHtml;

    renderQuiz(lesson);

    el.missionXp.textContent = "+" + lesson.xp + " XP";
    el.missionInstruction.textContent = lesson.mission.instruction;
    el.missionChecklist.innerHTML = "";
    lesson.mission.checklist.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      el.missionChecklist.appendChild(li);
    });

    el.prevLessonBtn.disabled = currentLessonIndex === 0;
    el.nextLessonBtn.textContent =
      currentLessonIndex === LESSONS.length - 1 ? "Buka Playground →" : "Pelajaran Berikutnya →";

    // Reset feedback & hint
    el.hintBanner.classList.add("hidden");
    el.hintBanner.textContent = "Petunjuk: " + lesson.hint;
    el.checkResult.className = "check-result hidden";
    el.checkResult.textContent = "";

    // Configure editor mode
    const draft = getLessonDraft(lesson);
    if (lesson.mode === "js") {
      el.editorModeLabel.textContent = "JavaScript";
      el.lessonFileTabs.classList.add("hidden");
      el.tabPreview.classList.add("hidden");
      el.codeInput.value = draft;
      setOutputTab("console");
      clearConsole(el.consoleOutput, 'Klik "Jalankan Kode" untuk melihat output JavaScript...');
    } else {
      el.editorModeLabel.textContent = "HTML + CSS + JS";
      el.lessonFileTabs.classList.remove("hidden");
      el.tabPreview.classList.remove("hidden");
      activeWebFile = lesson.activeFile || "html";
      el.fileTabBtns.forEach((tabBtn) => {
        tabBtn.classList.toggle("active", tabBtn.dataset.lang === activeWebFile);
      });
      el.codeInput.value = draft[activeWebFile] || "";
      setOutputTab(lesson.defaultTab || "preview");
      clearConsole(el.consoleOutput, "Output console.log halaman web akan tampil di sini...");
      runCurrentLessonCode(false);
    }

    updateLineNumbers();
    renderSidebar();
    updateProgressUI();
  }

  function runCurrentLessonCode(switchTabOnRun) {
    const lesson = LESSONS[currentLessonIndex];
    if (!lesson) return null;

    saveCurrentEditorToDraft();

    if (lesson.mode === "js") {
      if (switchTabOnRun !== false) setOutputTab("console");
      clearConsole(el.consoleOutput);
      const result = runJavaScript(el.codeInput.value);
      if (result.logs.length === 0 && result.errors.length === 0) {
        appendConsoleLine(el.consoleOutput, "(Kode berjalan tanpa error, belum ada console.log)", "info");
      }
      result.logs.forEach((msg) => appendConsoleLine(el.consoleOutput, msg));
      result.errors.forEach((err) => appendConsoleLine(el.consoleOutput, err, "error"));
      return { mode: "js", code: el.codeInput.value, ...result };
    }

    const files = getLessonDraft(lesson);
    clearConsole(el.consoleOutput, "Menjalankan halaman web...");
    renderWebPreview(el.webPreview, {
      html: files.html,
      css: files.css,
      js: files.js,
      channelId: "lesson"
    });
    if (switchTabOnRun) {
      setOutputTab(lesson.defaultTab || "preview");
    }
    return { mode: "web", files };
  }

  function checkCurrentLesson() {
    const lesson = LESSONS[currentLessonIndex];
    const execResult = runCurrentLessonCode(true);
    if (!execResult) return;

    const verdict = lesson.validate(execResult);
    el.checkResult.className = "check-result " + (verdict.passed ? "success" : "error");
    el.checkResult.textContent = (verdict.passed ? "✓ Berhasil! " : "Belum lolos: ") + verdict.message;

    if (verdict.passed) {
      if (!state.completedIds.includes(lesson.id)) {
        state.completedIds.push(lesson.id);
        saveState();
      }
      el.statusBadge.textContent = "Selesai ✓";
      el.statusBadge.classList.add("done");
      renderSidebar();
      renderRoadmap();
      updateProgressUI();
    }
  }

  function loadPlaygroundTemplate(name) {
    const tpl = PLAYGROUND_TEMPLATES[name] || PLAYGROUND_TEMPLATES.counter;
    el.pgHtml.value = tpl.html;
    el.pgCss.value = tpl.css;
    el.pgJs.value = tpl.js;
    runPlayground();
  }

  function runPlayground() {
    clearConsole(el.pgConsole, "Menjalankan Playground...");
    renderWebPreview(el.pgIframe, {
      html: el.pgHtml.value,
      css: el.pgCss.value,
      js: el.pgJs.value,
      channelId: "playground"
    });
  }

  function renderGlossary(query) {
    const q = (query || "").trim().toLowerCase();
    const filtered = GLOSSARY.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
    );

    el.glossaryGrid.innerHTML = "";
    if (filtered.length === 0) {
      el.glossaryGrid.innerHTML =
        '<p style="color: var(--text-muted)">Tidak ada istilah yang cocok dengan pencarian "' +
        q.replace(/</g, "&lt;") +
        '".</p>';
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "glossary-card";
      card.innerHTML = `
        <h3>${item.term}</h3>
        <p>${item.meaning}</p>
        <code>${item.example.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code>
      `;
      el.glossaryGrid.appendChild(card);
    });
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove("open");
    el.sidebarBackdrop.classList.remove("open");
  }

  function enableTabIndent(textarea, onChange) {
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = textarea.value.substring(0, start) + "  " + textarea.value.substring(end);
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        if (onChange) onChange();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        if (textarea === el.codeInput) {
          runCurrentLessonCode(true);
        } else {
          runPlayground();
        }
      }
    });
  }

  function bindEvents() {
    el.navPills.forEach((pill) => {
      pill.addEventListener("click", () => switchView(pill.dataset.view));
    });

    el.brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("home");
    });

    el.startBtn.addEventListener("click", () => {
      openLesson(state.currentLessonId);
      switchView("learn");
    });

    el.openPgBtn.addEventListener("click", () => switchView("playground"));

    el.themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme(state.theme);
      saveState();
    });

    el.menuToggle.addEventListener("click", () => {
      el.sidebar.classList.add("open");
      el.sidebarBackdrop.classList.add("open");
    });
    el.closeSidebar.addEventListener("click", closeMobileSidebar);
    el.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    el.resetProgressBtn.addEventListener("click", () => {
      state.completedIds = [];
      state.drafts = {};
      state.currentLessonId = LESSONS[0].id;
      saveState();
      openLesson(LESSONS[0].id);
      renderRoadmap();
    });

    el.prevLessonBtn.addEventListener("click", () => {
      if (currentLessonIndex > 0) {
        openLesson(LESSONS[currentLessonIndex - 1].id);
      }
    });

    el.nextLessonBtn.addEventListener("click", () => {
      if (currentLessonIndex < LESSONS.length - 1) {
        openLesson(LESSONS[currentLessonIndex + 1].id);
      } else {
        switchView("playground");
      }
    });

    el.fileTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        saveCurrentEditorToDraft();
        activeWebFile = btn.dataset.lang;
        el.fileTabBtns.forEach((b) => b.classList.toggle("active", b === btn));
        const draft = getLessonDraft(LESSONS[currentLessonIndex]);
        el.codeInput.value = draft[activeWebFile] || "";
        updateLineNumbers();
      });
    });

    el.codeInput.addEventListener("input", () => {
      updateLineNumbers();
      saveCurrentEditorToDraft();
    });
    el.codeInput.addEventListener("scroll", () => {
      el.lineNumbers.scrollTop = el.codeInput.scrollTop;
    });
    enableTabIndent(el.codeInput, () => {
      updateLineNumbers();
      saveCurrentEditorToDraft();
    });

    el.hintBtn.addEventListener("click", () => {
      el.hintBanner.classList.toggle("hidden");
    });

    el.solutionBtn.addEventListener("click", () => {
      const lesson = LESSONS[currentLessonIndex];
      if (lesson.mode === "js") {
        el.codeInput.value = lesson.solution;
        state.drafts[lesson.id] = lesson.solution;
      } else {
        state.drafts[lesson.id] = structuredCloneCompat(lesson.solution);
        el.codeInput.value = lesson.solution[activeWebFile] || "";
      }
      saveState();
      updateLineNumbers();
      runCurrentLessonCode(true);
    });

    el.resetCodeBtn.addEventListener("click", () => {
      const lesson = LESSONS[currentLessonIndex];
      delete state.drafts[lesson.id];
      saveState();
      openLesson(lesson.id);
    });

    el.runCodeBtn.addEventListener("click", () => runCurrentLessonCode(true));
    el.checkAnswerBtn.addEventListener("click", checkCurrentLesson);

    el.tabConsole.addEventListener("click", () => setOutputTab("console"));
    el.tabPreview.addEventListener("click", () => setOutputTab("preview"));
    el.clearConsoleBtn.addEventListener("click", () => {
      clearConsole(el.consoleOutput, "Konsol dibersihkan.");
    });

    // Playground events
    el.templateSelect.addEventListener("change", () => {
      loadPlaygroundTemplate(el.templateSelect.value);
    });
    el.pgRunBtn.addEventListener("click", runPlayground);
    el.pgClearConsole.addEventListener("click", () => {
      clearConsole(el.pgConsole, "Konsol dibersihkan.");
    });
    [el.pgHtml, el.pgCss, el.pgJs].forEach((ta) => enableTabIndent(ta));

    // Glossary search
    el.glossarySearch.addEventListener("input", (e) => {
      renderGlossary(e.target.value);
    });

    // Receive console logs from sandboxed preview iframes
    window.addEventListener("message", (event) => {
      const data = event.data;
      if (!data || data.source !== "kodenol-preview") return;
      if (data.channelId === "lesson") {
        appendConsoleLine(el.consoleOutput, data.text, data.type === "error" ? "error" : "");
      } else if (data.channelId === "playground") {
        appendConsoleLine(el.pgConsole, data.text, data.type === "error" ? "error" : "");
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    renderRoadmap();
    renderGlossary("");
    openLesson(state.currentLessonId);
    updateProgressUI();
    bindEvents();
  }

  init();
})();
