# Paulistando

**São Paulo em pixel art. Anda, senta, conversa.** Jogue em **[paulistando.com](https://paulistando.com)**.

![Horizonte de São Paulo em pixel art com o nome Paulistando](site/og.png)

Um jogo tranquilo e gratuito, no navegador e no celular, para passear por São Paulo: crie sua personagem, pegue o
metrô, ande pela Avenida Paulista, veja o Copan de cima, sente num banco, dance e converse com quem está jogando
agora.

## O que tem

- **Lugares:** Avenida Paulista (Praça do Ciclista, IMS, Conjunto Nacional, MASP, Trianon, Cidade Matarazzo, FIESP,
  I Cultural e Sesc, Japan House e Casa das Rosas), Centro (Copan, Edifício Itália, Galeria do Rock, Martinelli,
  Catedral da Sé, Sesc Dom Pedro II e Mercadão), Vale do Anhangabaú (Theatro Municipal, Viaduto do Chá, Viaduto
  Santa Ifigênia, Mirante do Vale), Luz e Pinacoteca, Liberdade, Rua Augusta, Santa Cecília, Pinheiros e Praça do
  Pôr do Sol, Faria Lima, Ibirapuera, as marginais e o Pico do Jaraguá.
- **Metrô e CPTM** com rotas reais, baldeações, túnel a pé e ônibus.
- **Mapa geográfico** com coordenadas reais (OpenStreetMap), rios, marginais com trânsito, parques e bairros.
- **Vista de cima** de cada lugar (botão "Ver de cima" ou tecla V).
- **Hora e clima reais de SP**, com o METAR do aeroporto de Congonhas.
- **Chat ao vivo e presença** de quem está jogando, com moderação (filtro de ofensas e links, limite de mensagens,
  silenciar pessoas).
- **Dancinhas**, emotes, decoração sazonal de Natal.

## Como funciona

| Parte | Onde | O quê |
|---|---|---|
| Jogo | `pixel3.tmpl.html` + `build/*.js` | Um único HTML com canvas 320×180, sem dependências |
| Montagem | `build/build3.py` | Junta o template e as cenas em `pixel.html` |
| Site | `build/site.py` → `site/` | Adiciona SEO, prévia e ícones; publicado no Cloudflare Pages |
| Tempo real | `rt/` | Cloudflare Worker + Durable Object: chat, presença e `/clima` |

## Rodar no seu computador

Precisa de Python 3 e (para o servidor de tempo real) Node.js.

```bash
python3 build/build3.py          # gera pixel.html
python3 build/site.py            # gera site/index.html
python3 -m http.server 8765      # abra http://localhost:8765/site/
```

O jogo local conecta no servidor público de chat (ele aceita `localhost`). Para rodar o seu próprio servidor:

```bash
cp rt/src/moderacao.example.js rt/src/moderacao.js   # regras de moderação (o arquivo real não é versionado)
cd rt && npx wrangler dev
```

Detalhes de publicação em [DEPLOY.md](DEPLOY.md).

## Contribuir

Sugestões de lugares, prédios mais fiéis e correções são muito bem-vindas: abra uma *issue* (de preferência com
foto ou link do lugar) ou um *pull request*. Cada lugar é uma função `LM.<id>` desenhada com retângulos em
`build/scenes.js` / `build/scenes2.js`.

## Créditos

- Dados de mapa: © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL).
- Clima: METAR via [aviationweather.gov](https://aviationweather.gov) (NOAA) e [Open-Meteo](https://open-meteo.com).
- Fontes: Silkscreen e Space Grotesk (Google Fonts, OFL).

## Licença

Código sob **MIT** ([LICENSE](LICENSE)). Arte e conteúdo sob **CC BY-NC 4.0**; o nome e o logo "Paulistando" não
estão licenciados ([LICENSE-ARTE.md](LICENSE-ARTE.md)).
