# TrophyPulse — Site oficial

Site oficial do [TrophyPulse](https://github.com/TrophyPulseApp/TrophyPulse): notificações de conquistas da Steam no estilo PlayStation 5 para Linux, com rastreamento 100% local e sem Steam Web API Key.

**No ar em:** https://trophypulseapp.github.io/

## Stack

HTML, CSS e JavaScript puros, sem framework e sem etapa de build. As fontes (Inter e JetBrains Mono, licença OFL) são servidas pelo próprio site. A única chamada externa é à API pública do GitHub, para mostrar a release mais recente e as estrelas.

## Estrutura

```
index.html               Página principal
404.html                 Página de erro
termos/ privacidade/     Páginas legais
assets/css/styles.css    Estilos de todas as páginas
assets/js/main.js        Menu, demo do overlay, abas, copiar, dados do GitHub
assets/img/screens/      Capturas do aplicativo (identificadores pessoais mascarados)
assets/img/og.png        Imagem de compartilhamento
assets/fonts/            Fontes e suas licenças
```

## Publicar no GitHub Pages (configuração única)

Este repositório deve se chamar **`TrophyPulseApp.github.io`** dentro da organização `TrophyPulseApp` — é esse nome que gera o endereço `https://trophypulseapp.github.io/`.

1. No repositório, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
3. Branch: **`main`**, pasta: **`/ (root)`**. Clique em **Save**.
4. Pronto. Como o site é estático e sem build, o GitHub Pages publica direto da branch — cada push na `main` atualiza o site automaticamente, sem GitHub Actions.

### Domínio próprio (opcional, futuro)

Para usar um domínio como `trophypulse.app`: em Settings → Pages → Custom domain, informe o domínio e crie no provedor de DNS um registro `CNAME` apontando para `trophypulseapp.github.io`. Depois, atualize as URLs canônicas em `index.html`, `robots.txt` e `sitemap.xml`.

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Atualizar o conteúdo

- **Nova versão do app:** o número e o link são buscados sozinhos. Atualize o changelog, o roadmap e os textos em `index.html`.
- **Capturas:** substitua os arquivos em `assets/img/screens/`. Antes de publicar, oculte IDs de conta e caminhos com seu nome de usuário.

## Contribuir

Encontrou um erro no site? Abra uma issue ou um Pull Request neste repositório.

## Licença

MIT — o mesmo do aplicativo. Projeto independente, sem afiliação com a Valve Corporation ou a Sony Interactive Entertainment.
