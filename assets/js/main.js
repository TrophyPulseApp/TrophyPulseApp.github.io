const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* Menu mobile */
const toggle = $(".nav-toggle");
const menu = $(".main-nav");
function setMenu(open) {
  menu.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}
toggle?.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
menu?.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));

/* Demonstração da notificação */
const TITLES = { bronze: "Primeiros Passos", silver: "Caçador Experiente", gold: "Lenda do Reino", rare: "Um em Mil", platinum: "Lenda do Oeste" };
$$("[data-simulate]").forEach((button) => button.addEventListener("click", () => {
  const tier = button.dataset.simulate;
  const toast = $("#toast");
  $("#toast-badge").src = $("#toast-icon").src = `assets/img/trophy-${tier}.webp`;
  $("#toast-title").textContent = TITLES[tier];
  toast.classList.remove("enter");
  void toast.offsetWidth; /* reinicia a animação */
  toast.classList.add("enter");
  $$("[data-simulate]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
}));

/* Abas das telas (com setas do teclado) */
const tabs = [...$$('[role="tab"]')];
function select(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => select(tab));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    select(next);
    next.focus();
  });
});

/* Copiar comandos */
$$("[data-copy]").forEach((button) => button.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = "Copiado ✓";
  } catch {
    button.textContent = "Selecione e copie";
  }
  setTimeout(() => { button.textContent = "Copiar"; }, 2000);
}));

/* Dados do GitHub. Se a API falhar, valem os valores do HTML. */
const API = "https://api.github.com/repos/TrophyPulseApp/TrophyPulse";
const getJson = (url) => fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null);

getJson(API).then((repo) => {
  if (!repo?.stargazers_count) return;
  $$("[data-stars]").forEach((el) => { el.textContent = `★ ${repo.stargazers_count}`; el.hidden = false; });
});

if ($("[data-release-version]")) {
  getJson(`${API}/releases/latest`).then((release) => {
    const asset = release?.assets?.find((a) => a.name.endsWith(".AppImage"));
    if (!asset) return;
    const size = (asset.size / 1048576).toFixed(1).replace(".", ",");
    const date = new Date(release.published_at).toLocaleDateString("pt-BR");
    $$("[data-release-version]").forEach((el) => { el.textContent = release.tag_name; });
    $$("[data-release-meta]").forEach((el) => { el.textContent = ` · ${size} MB · ${date}`; });
    $$("[data-download-link]").forEach((el) => { el.href = asset.browser_download_url; });
    $$("[data-asset-name]").forEach((el) => { el.textContent = asset.name; });
    $$("[data-copy-install]").forEach((el) => { el.dataset.copy = `chmod +x ${asset.name}\n./${asset.name}`; });
  });
}
