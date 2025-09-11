# Portfólio com Astro • Elegante, Responsivo e Interativo

Aplicação Astro com Tailwind e assets locais (SVG placeholders). Inclui:
- **Analytics (GA4)** com ID placeholder (troque `G-XXXXXXXXXX`).
- **Novas seções (estrutura)**: Experiência, Destaques, Roadmap, Notas técnicas, FAQ.
- **GitHub Actions** para deploy no **GitHub Pages**.

## Requisitos
- Node.js 18+ (recomendado 20)
- Git

## Rodar localmente (Windows PowerShell)
```powershell
cd "C:\GitHub Repositories\portfolio-astro-elegante"
npm install
npm run dev
```

Acesse http://localhost:4321/

## Publicar no GitHub Pages (Actions)
1. Crie um repositório no GitHub e suba o código:
   ```powershell
   git init
   git add .
   git commit -m "feat: astro portfolio initial"
   git branch -M main
   git remote add origin https://github.com/<seu-usuario>/<seu-repo>.git
   git push -u origin main
   ```
2. No GitHub, vá em **Settings → Pages** e selecione **Build and deployment: GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` já está pronto. A cada push no `main`, o site será construído e publicado em Pages.

## Personalizações rápidas
- **Analytics**: edite `src/layouts/BaseLayout.astro` e troque `G-XXXXXXXXXX` pelo seu ID GA4.
- **Imagens**: troque os SVGs em `public/assets/img/` por suas imagens (`.webp` preferencial).
- **Contato**: atualize email/GitHub/LinkedIn em `src/pages/index.astro`.
