/* Menu mobile */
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

/* Teste rápido do overlay (mesmos botões do aplicativo) */
const RARITIES = {
  bronze: "Primeiros Passos",
  prata: "Caçador Experiente",
  ouro: "Lenda do Reino",
  rara: "Um em Mil",
  platina: "Lenda do Oeste",
};
const toast = document.getElementById("toast");
const buttons = document.querySelectorAll("[data-simulate]");

function simulate(rarity) {
  if (!toast || !RARITIES[rarity]) return;
  toast.dataset.rarity = rarity;
  document.getElementById("toast-title").textContent = RARITIES[rarity];
  toast.classList.remove("is-entering");
  void toast.offsetWidth; /* reinicia a animação */
  toast.classList.add("is-entering");
  buttons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.simulate === rarity));
}
buttons.forEach((btn) => btn.addEventListener("click", () => simulate(btn.dataset.simulate)));
simulate("platina");

/* Copiar comandos de instalação */
const copyBtn = document.querySelector("[data-copy]");
if (copyBtn && navigator.clipboard) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      const original = copyBtn.textContent;
      copyBtn.textContent = "Comandos copiados ✓";
      setTimeout(() => { copyBtn.textContent = original; }, 2200);
    } catch {
      /* clipboard indisponível: mantém o botão como está */
    }
  });
}

/*
 * Release mais recente direto da API do GitHub.
 * Atualiza versão, tamanho, data, nome do arquivo e links de download.
 * Se a API falhar (offline, rate limit), valem os valores estáticos do HTML.
 */
async function refreshRelease() {
  try {
    const res = await fetch("https://api.github.com/repos/TrophyPulseApp/TrophyPulse/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const release = await res.json();
    const asset = (release.assets || []).find((a) => a.name.endsWith(".AppImage"));
    if (!asset) return;

    const version = release.tag_name; /* ex.: v1.2.0 */
    const sizeMb = (asset.size / (1024 * 1024)).toFixed(1).replace(".", ",");
    const date = new Date(release.published_at).toLocaleDateString("pt-BR");

    document.querySelectorAll("[data-release-version]").forEach((el) => { el.textContent = version; });
    document.querySelectorAll("[data-release-size]").forEach((el) => { el.textContent = `${sizeMb} MB`; });
    document.querySelectorAll("[data-release-date]").forEach((el) => { el.textContent = date; });
    document.querySelectorAll("[data-download-link]").forEach((el) => { el.href = asset.browser_download_url; });
    document.querySelectorAll("[data-asset-name]").forEach((el) => { el.textContent = asset.name; });
    if (copyBtn) copyBtn.dataset.copy = `chmod +x ${asset.name} && ./${asset.name}`;
  } catch {
    /* mantém o fallback estático */
  }
}
refreshRelease();

/* Ano do rodapé */
const yearEl = document.querySelector("[data-year]");
if (yearEl) yearEl.textContent = new Date().getFullYear();
