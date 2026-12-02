(() => {
  const stage = document.querySelector("#stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const pageNow = document.querySelector("#pageNow");
  const prevButton = document.querySelector("#prevButton");
  const nextButton = document.querySelector("#nextButton");
  const pageButton = document.querySelector("#pageButton");
  const notesButton = document.querySelector("#notesButton");
  const notesPanel = document.querySelector("#notesPanel");
  const notesContent = document.querySelector("#notesContent");
  const notesClose = document.querySelector("#notesClose");
  const overview = document.querySelector("#overview");
  const overviewGrid = document.querySelector("#overviewGrid");
  const overviewButton = document.querySelector("#overviewButton");
  const overviewClose = document.querySelector("#overviewClose");
  const fullscreenButton = document.querySelector("#fullscreenButton");
  const toast = document.querySelector("#toast");
  const app = document.querySelector(".app");

  const total = slides.length;
  let current = initialSlide();
  let toastTimer;
  let uiTimer;
  let jumpBuffer = "";
  let jumpTimer;

  function initialSlide() {
    const value = Number.parseInt(window.location.hash.replace("#", ""), 10);
    if (Number.isFinite(value) && value >= 1 && value <= total) {
      return value - 1;
    }
    return 0;
  }

  function formatNumber(value) {
    return String(value).padStart(2, "0");
  }

  function scaleStage() {
    const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    stage.style.setProperty("--slide-scale", String(scale));
  }

  function updateScaleThumbnails() {
    document.querySelectorAll(".thumb-canvas").forEach((canvas) => {
      const scale = canvas.clientWidth / 1280;
      const slide = canvas.querySelector(".slide");
      if (slide) slide.style.transform = `scale(${scale})`;
    });
  }

  function setNotes(index) {
    const note = slides[index].querySelector(".notes");
    notesContent.textContent = note ? note.textContent.trim() : "这一页没有备注。";
  }

  function syncOverviewCurrent() {
    overviewGrid.querySelectorAll(".overview-thumb").forEach((button, index) => {
      button.classList.toggle("is-current", index === current);
      button.setAttribute("aria-current", index === current ? "page" : "false");
    });
  }

  function render(index, options = {}) {
    const next = Math.max(0, Math.min(total - 1, index));
    current = next;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === current;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", isActive ? "false" : "true");
    });
    pageNow.textContent = formatNumber(current + 1);
    prevButton.disabled = current === 0;
    nextButton.disabled = current === total - 1;
    prevButton.style.opacity = current === 0 ? "0.32" : "";
    nextButton.style.opacity = current === total - 1 ? "0.32" : "";
    setNotes(current);
    syncOverviewCurrent();

    if (!options.fromHash) {
      try {
        history.replaceState(null, "", `#${current + 1}`);
      } catch (_) {
        // Local files in some browsers disallow history updates; navigation still works.
      }
    }
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1500);
  }

  function revealUI() {
    app.classList.add("ui-visible");
    window.clearTimeout(uiTimer);
    uiTimer = window.setTimeout(() => {
      if (!notesPanel.classList.contains("is-open") && !overview.classList.contains("is-open")) {
        app.classList.remove("ui-visible");
      }
    }, 2400);
  }

  function toggleNotes(force) {
    const open = typeof force === "boolean" ? force : !notesPanel.classList.contains("is-open");
    notesPanel.classList.toggle("is-open", open);
    notesPanel.setAttribute("aria-hidden", open ? "false" : "true");
    notesButton.setAttribute("aria-pressed", open ? "true" : "false");
    if (open) {
      app.classList.add("ui-visible");
      window.clearTimeout(uiTimer);
    } else {
      revealUI();
    }
  }

  function buildOverview() {
    overviewGrid.replaceChildren();
    slides.forEach((slide, index) => {
      const button = document.createElement("button");
      button.className = "overview-thumb";
      button.type = "button";
      button.setAttribute("aria-label", `跳到第 ${index + 1} 页`);

      const canvas = document.createElement("span");
      canvas.className = "thumb-canvas";
      const clone = slide.cloneNode(true);
      clone.classList.remove("is-active");
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll(".notes").forEach((node) => node.remove());
      canvas.append(clone);

      const meta = document.createElement("span");
      meta.className = "thumb-meta";
      const title = document.createElement("span");
      const heading = slide.querySelector(".cover-title, .slide-title, .section-copy h2");
      title.textContent = heading ? heading.textContent.replace(/\s+/g, " ").trim() : `第 ${index + 1} 页`;
      const number = document.createElement("b");
      number.textContent = formatNumber(index + 1);
      meta.append(title, number);

      button.append(canvas, meta);
      button.addEventListener("click", () => {
        render(index);
        toggleOverview(false);
      });
      overviewGrid.append(button);
    });
    syncOverviewCurrent();
    window.requestAnimationFrame(updateScaleThumbnails);
  }

  function toggleOverview(force) {
    const open = typeof force === "boolean" ? force : !overview.classList.contains("is-open");
    overview.classList.toggle("is-open", open);
    overview.setAttribute("aria-hidden", open ? "false" : "true");
    overviewButton.setAttribute("aria-pressed", open ? "true" : "false");
    if (open) {
      toggleNotes(false);
      app.classList.add("ui-visible");
      window.clearTimeout(uiTimer);
      overview.scrollTop = 0;
      window.requestAnimationFrame(() => {
        updateScaleThumbnails();
        overviewClose.focus();
      });
    } else {
      revealUI();
      overviewButton.focus();
    }
  }

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (_) {
      showToast("当前浏览器未允许全屏，可按 F11 或 ⌃⌘F");
    }
  }

  function handleJumpBuffer(key) {
    window.clearTimeout(jumpTimer);
    jumpBuffer += key;
    jumpTimer = window.setTimeout(() => {
      const target = Number.parseInt(jumpBuffer, 10);
      if (Number.isFinite(target) && target >= 1 && target <= total) {
        render(target - 1);
      }
      jumpBuffer = "";
    }, 650);
  }

  function handleKeydown(event) {
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const key = event.key;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    revealUI();

    if (/^[0-9]$/.test(key)) {
      handleJumpBuffer(key);
      return;
    }

    switch (key) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
      case " ":
        event.preventDefault();
        if (overview.classList.contains("is-open")) return;
        render(current + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
        event.preventDefault();
        if (overview.classList.contains("is-open")) return;
        render(current - 1);
        break;
      case "Home":
        event.preventDefault();
        render(0);
        break;
      case "End":
        event.preventDefault();
        render(total - 1);
        break;
      case "n":
      case "N":
        event.preventDefault();
        toggleNotes();
        break;
      case "o":
      case "O":
        event.preventDefault();
        toggleOverview();
        break;
      case "f":
      case "F":
        event.preventDefault();
        toggleFullscreen();
        break;
      case "Escape":
        if (overview.classList.contains("is-open")) {
          event.preventDefault();
          toggleOverview(false);
        } else if (notesPanel.classList.contains("is-open")) {
          event.preventDefault();
          toggleNotes(false);
        }
        break;
      case "?":
        event.preventDefault();
        showToast("← → 翻页 · N 备注 · O 总览 · F 全屏 · 数字跳页");
        break;
      default:
        break;
    }
  }

  prevButton.addEventListener("click", () => render(current - 1));
  nextButton.addEventListener("click", () => render(current + 1));
  pageButton.addEventListener("click", () => toggleOverview(true));
  overviewButton.addEventListener("click", () => toggleOverview());
  overviewClose.addEventListener("click", () => toggleOverview(false));
  notesButton.addEventListener("click", () => toggleNotes());
  notesClose.addEventListener("click", () => toggleNotes(false));
  fullscreenButton.addEventListener("click", toggleFullscreen);

  window.addEventListener("keydown", handleKeydown);
  window.addEventListener("resize", () => {
    scaleStage();
    if (overview.classList.contains("is-open")) updateScaleThumbnails();
  });
  window.addEventListener("mousemove", revealUI, { passive: true });
  window.addEventListener("touchstart", revealUI, { passive: true });
  window.addEventListener("hashchange", () => {
    const value = Number.parseInt(window.location.hash.replace("#", ""), 10);
    if (Number.isFinite(value) && value >= 1 && value <= total && value - 1 !== current) {
      render(value - 1, { fromHash: true });
    }
  });
  document.addEventListener("fullscreenchange", () => {
    fullscreenButton.setAttribute(
      "aria-label",
      document.fullscreenElement ? "退出全屏演示" : "全屏演示"
    );
    if (document.fullscreenElement) showToast("按 Esc 退出全屏");
  });

  buildOverview();
  scaleStage();
  render(current, { fromHash: true });
  overviewButton.setAttribute("aria-pressed", "false");
  notesButton.setAttribute("aria-pressed", "false");
  revealUI();
})();
