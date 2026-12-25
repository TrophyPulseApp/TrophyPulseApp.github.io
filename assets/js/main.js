document.documentElement.classList.add("js");

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".main-nav");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- Achievement toast demo ---------- */
const RARITIES = {
  bronze:  { title: "Primeiros Passos" },
  prata:   { title: "Caçador Experiente" },
  ouro:    { title: "Lenda do Reino" },
  rara:    { title: "Um em Mil" },
  platina: { title: "Lenda do Oeste" },
};
const toast = document.getElementById("toast");
const buttons = document.querySelectorAll("[data-simulate]");

function simulate(rarity) {
  const data = RARITIES[rarity];
  if (!toast || !data) return;
  toast.dataset.rarity = rarity;
  document.getElementById("toast-title").textContent = data.title;
  document.getElementById("toast-subtitle").textContent =
    "Desbloqueou uma conquista de teste no TrophyPulse";
  toast.classList.remove("is-entering");
  void toast.offsetWidth; /* restart the animation */
  toast.classList.add("is-entering");
  buttons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.simulate === rarity));
}
buttons.forEach((btn) => btn.addEventListener("click", () => simulate(btn.dataset.simulate)));
simulate("platina");

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* ---------- Copy install commands ---------- */
const copyBtn = document.querySelector("[data-copy]");
if (copyBtn && navigator.clipboard) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      const original = copyBtn.textContent;
      copyBtn.textContent = "Comandos copiados ✓";
      setTimeout(() => { copyBtn.textContent = original; }, 2200);
    } catch {
      /* clipboard unavailable: leave the button as is */
    }
  });
}

/* ---------- Latest release from GitHub (with static fallback) ---------- */
async function refreshRelease() {
  try {
    const res = await fetch("https://api.github.com/repos/TrophyPulseApp/TrophyPulse/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const release = await res.json();
    const asset = (release.assets || []).find((a) => a.name.endsWith(".AppImage"));
    if (!asset) return;

    const version = release.tag_name; /* e.g. v1.0.1 */
    const sizeMb = (asset.size / (1024 * 1024)).toFixed(0);

    document.querySelectorAll("[data-release-version]").forEach((el) => { el.textContent = version; });
    document.querySelectorAll("[data-download-link]").forEach((el) => { el.href = asset.browser_download_url; });
    document.querySelectorAll("[data-asset-name]").forEach((el) => { el.textContent = asset.name; });
    const meta = document.querySelector("[data-release-meta]");
    if (meta) meta.textContent = `Versão atual: ${version} · ${sizeMb} MB.`;
    if (copyBtn) copyBtn.dataset.copy = `chmod +x ${asset.name} && ./${asset.name}`;
  } catch {
    /* offline or rate-limited: the static v1.0.1 links in the HTML remain valid */
  }
}
refreshRelease();

/* ---------- Footer year ---------- */
const yearEl = document.querySelector("[data-year]");
if (yearEl) yearEl.textContent = new Date().getFullYear();
