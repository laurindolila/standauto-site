# 🌐 StandAuto — Site

Site de apresentação da aplicação **[StandAuto](https://github.com/laurindolila/standauto)**, feito com [Docusaurus](https://docusaurus.io/).

🔗 **Site publicado:** https://laurindolila.github.io/standauto-site/

## Conteúdo do site
| Secção | Pasta |
|--------|-------|
| Página inicial | `src/pages/index.js` |
| Manual do utilizador | `docs/` |
| Blog | `blog/` |
| Página da equipa | `src/pages/equipa.md` |
| Configuração | `docusaurus.config.js` |

## Executar localmente
Requisitos: **Node.js 24+**

```bash
npm install
npm run start
```
Abrir http://localhost:3000/standauto-site/

## Publicar no GitHub Pages
```bash
GIT_USER=laurindolila npm run deploy
```

## Fluxo de trabalho
`main` (versões publicadas) · `develop` (integração) · `feature/*` (uma tarefa por ramo, integrada por Pull Request) · `release/*`

## Grupo
| Número | Nome |
|--------|------|
| 94101 | Marcio Galamba |
| 94103 | David Silva |
| 94193 | Laurindo Lila |