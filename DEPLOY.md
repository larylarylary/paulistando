# Paulistando: como atualizar

- Jogo (fonte): `pixel3.tmpl.html` + `build/` (hero.js, scenes.js, work.js), montados com `python3 build/build3.py` em `pixel.html`.
- Site: `site/index.html`, gerado por `build/site.py` a partir de `pixel.html`.
  Publicar: `npx wrangler pages deploy site --project-name paulistando --branch main`
- Chat/jogadores (Worker + Durable Object): pasta `rt/`, publicar com `cd rt && npx wrangler deploy`.
  Endereço: wss://rt.paulistando.com/ws (aceita só paulistando.com, *.pages.dev e localhost).
- SEO/prévia: `python3 build/site.py` depois do build (gera `site/index.html`, robots, sitemap, manifest).
- Moderação: a lista real fica em `rt/src/moderacao.js` (fora do git). Sem ela o Worker não compila: copie de `moderacao.example.js`.
