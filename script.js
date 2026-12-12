const toast = document.querySelector(".toast");
let toastTimer = 0;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

async function copyText(text, sourceEl) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }

  showToast(`Copied: ${text}`);
  if (sourceEl) {
    sourceEl.classList.add("is-copied");
    setTimeout(() => sourceEl.classList.remove("is-copied"), 1100);
  }
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const text = button.dataset.copy;
    if (text) copyText(text, button);
  });
});

// Mobile navigation drawer
const menuToggle = document.querySelector(".menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

if (menuToggle && mobileDrawer) {
  const closeDrawer = () => {
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
}

// Interactive HUD V3 mode preview
const HUD_MODES = {
  chat: {
    voice: "Wake Ready",
    control: "Validated",
    prompt: "Beta release ke liye team ko ek short update email draft kar do.",
    reply:
      "Drafted subject & body for Cosmic Beta V1.0.0 RC1. Ready to review in Smart Email Composer or trigger via voice.",
    label: "AI Core V2 • English & Hinglish Intent Routing",
    cmd: "help",
  },
  vision: {
    voice: "Listening",
    control: "Read-Only",
    prompt: "explain my screen",
    reply:
      "Analyzed active window text and stack trace. Detected missing dependency in local workspace and suggested a 1-step fix.",
    label: "Screen Vision • Error & Visible Text Analysis",
    cmd: "explain my screen",
  },
  control: {
    voice: "Protected",
    control: "Safe Assist",
    prompt: "open chrome and check app control status",
    reply:
      "Jarvis Hands verified action plan. Real App Control toggle remains OFF by default until explicitly approved.",
    label: "App Control Agent • Validated Windows Actions",
    cmd: "app control status",
  },
  mission: {
    voice: "Active",
    control: "Scoped",
    prompt: "start coding mission",
    reply:
      "Launched Coding Mission: editor focused, project scanned, break reminder armed, and task timeline synced to HUD V3.",
    label: "Mission Mode • Autonomous Workspace Orchestration",
    cmd: "start coding mission",
  },
};

const hudTabs = document.querySelectorAll("[data-hud-mode]");
const hudPrompt = document.getElementById("hud-prompt");
const hudReply = document.getElementById("hud-reply");
const hudVoiceState = document.getElementById("hud-voice-state");
const hudControlState = document.getElementById("hud-control-state");
const hudActionLabel = document.getElementById("hud-action-label");
const hudTryCmd = document.getElementById("hud-try-cmd");

hudTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const mode = HUD_MODES[tab.dataset.hudMode];
    if (!mode) return;

    hudTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (hudPrompt) hudPrompt.textContent = mode.prompt;
    if (hudReply) hudReply.textContent = mode.reply;
    if (hudVoiceState) hudVoiceState.textContent = mode.voice;
    if (hudControlState) hudControlState.textContent = mode.control;
    if (hudActionLabel) hudActionLabel.textContent = mode.label;
    if (hudTryCmd) {
      hudTryCmd.dataset.copy = mode.cmd;
      hudTryCmd.textContent = `Copy "${mode.cmd}"`;
    }
  });
});

// Feature category filtering
const filterButtons = document.querySelectorAll("[data-filter]");
const featureGrid = document.getElementById("feature-grid");
const featureCards = document.querySelectorAll(".feature-card[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.toggle("is-active", btn === button));

    if (featureGrid) {
      featureGrid.classList.toggle("is-filtered", selected !== "all");
    }

    featureCards.forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

// Cursor spotlight on feature cards
featureCards.forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", `${x.toFixed(1)}%`);
    card.style.setProperty("--my", `${y.toFixed(1)}%`);
  });
});

// Command search filter
const commandSearch = document.getElementById("command-search");
const commandChips = document.querySelectorAll("#command-list .copy-chip");
const commandEmpty = document.getElementById("command-empty");

if (commandSearch) {
  commandSearch.addEventListener("input", () => {
    const query = commandSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    commandChips.forEach((chip) => {
      const match = (chip.dataset.copy || "").toLowerCase().includes(query);
      chip.hidden = !match;
      if (match) visibleCount += 1;
    });

    if (commandEmpty) {
      commandEmpty.hidden = visibleCount > 0;
    }
  });
}

// Scroll reveal
const revealTargets = document.querySelectorAll(".feature-card, .step, .req-card, .support-panel");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

const isWindows = /Windows/i.test(navigator.userAgent);
if (!isWindows) {
  showToast("Cosmic installer is built for Windows PCs.");
}
