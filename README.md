# TrophyPulse — Site oficial

Site oficial do [TrophyPulse](https://github.com/TrophyPulseApp/TrophyPulse): notificações de conquistas da Steam no estilo PlayStation 5 para Linux, com rastreamento 100% local e sem Steam Web API Key.

**No ar em:** https://trophypulseapp.github.io/

## Stack

HTML, CSS e JavaScript puros — sem framework e sem etapa de build. Isso significa:

- Hospedagem gratuita e direta no **GitHub Pages**;
- Carregamento rápido e zero dependências para manter;
- Qualquer pessoa consegue editar: é só abrir os arquivos.

A única chamada externa é para a API pública do GitHub, que busca a release mais recente do aplicativo e atualiza automaticamente a versão e o link de download da página. Se a API estiver indisponível, os links estáticos do HTML continuam valendo.

## Estrutura

```
index.html                  Página principal (hero, funcionalidades, download, roadmap, FAQ)
404.html                    Página de erro
assets/css/styles.css       Estilos (identidade charcoal / electric blue / cyan / silver)
assets/js/main.js           Menu mobile, demo de raridades, release mais recente via API
assets/img/logo.svg         Logo horizontal oficial
assets/img/icon.svg         Ícone oficial (também é o favicon)
robots.txt / sitemap.xml    SEO
.nojekyll                   Impede o Jekyll de processar os arquivos no GitHub Pages
.github/workflows/pages.yml Deploy automático no GitHub Pages a cada push na main
```

## Publicar no GitHub Pages (configuração única)

Este repositório deve se chamar **`TrophyPulseApp.github.io`** dentro da organização `TrophyPulseApp` — é esse nome que gera o endereço `https://trophypulseapp.github.io/`.

1. No repositório, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **GitHub Actions**.
3. Pronto. O workflow `.github/workflows/pages.yml` publica o site a cada push na branch `main`, e o endereço aparece em Settings → Pages.

> Alternativa sem Actions: em Source, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`. Como o site é estático e sem build, os dois caminhos funcionam.

### Domínio próprio (opcional, futuro)

Para usar um domínio como `trophypulse.app`: em Settings → Pages → Custom domain, informe o domínio e crie no provedor de DNS um registro `CNAME` apontando para `trophypulseapp.github.io`. Depois, atualize as URLs canônicas em `index.html`, `robots.txt` e `sitemap.xml`.

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Atualizar o conteúdo

- **Nova versão do app:** nada a fazer — a página busca a release mais recente sozinha. (Opcional: atualizar os links estáticos de fallback em `index.html`.)
- **Screenshots:** substitua os placeholders da seção "Por dentro do app" em `index.html` por `<img>` apontando para arquivos em `assets/img/`.
- **Textos e seções:** tudo está em `index.html`, comentado por seção.

## Licença

MIT — o mesmo do aplicativo. Projeto independente, sem afiliação com a Valve Corporation ou a Sony Interactive Entertainment.
