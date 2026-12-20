"""Gera site/index.html a partir de pixel.html, com SEO (title, meta, Open Graph, JSON-LD, noscript).
Uso: python3 build/site.py"""
import re, json
s = open('pixel.html').read()
U = 'https://paulistando.com/'
T = 'Paulistando · São Paulo em pixel art, um jogo online de graça'
D = ('Passeie por São Paulo em pixel art: Avenida Paulista, MASP, Copan, Anhangabaú, Pinacoteca, Liberdade e mais. '
     'Ande de metrô, veja o clima e o horário reais de SP, dance e converse com quem está jogando agora. Grátis, no navegador e no celular.')
ld = {"@context": "https://schema.org", "@type": "VideoGame", "name": "Paulistando", "url": U, "description": D,
      "inLanguage": "pt-BR", "genre": ["Simulação", "Social", "Pixel art"], "gamePlatform": ["Navegador", "Celular"],
      "applicationCategory": "Game", "operatingSystem": "Qualquer", "image": U + "og.png",
      "offers": {"@type": "Offer", "price": "0", "priceCurrency": "BRL"},
      "contentLocation": {"@type": "Place", "name": "São Paulo, Brasil"}}
head = f'''<title>{T}</title>
<meta name="description" content="{D}">
<link rel="canonical" href="{U}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#1b1f4b">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Paulistando">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="{U}">
<meta property="og:title" content="Paulistando · São Paulo em pixel art">
<meta property="og:description" content="Ande pela Paulista, pegue o metrô, dance e converse com quem está jogando agora. De graça, no navegador.">
<meta property="og:image" content="{U}og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Horizonte de São Paulo em pixel art ao pôr do sol com o nome Paulistando">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Paulistando · São Paulo em pixel art">
<meta name="twitter:description" content="Ande pela Paulista, pegue o metrô, dance e converse com quem está jogando agora.">
<meta name="twitter:image" content="{U}og.png">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>'''
s, n = re.subn(r'<title>.*?</title>', head, s, count=1); assert n == 1
s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', s, count=1)
nos = '''<noscript><main style="padding:24px;color:#eceaf7;font-family:sans-serif;max-width:720px">
<h1>Paulistando: São Paulo em pixel art</h1>
<p>Um jogo online e gratuito para passear por São Paulo. Crie sua personagem, pegue o metrô e visite a Avenida Paulista (MASP, Conjunto Nacional, IMS, Japan House), o Centro (Copan, Edifício Itália, Galeria do Rock, Martinelli, Catedral da Sé, Theatro Municipal, Vale do Anhangabaú), a Luz (Estação da Luz e Pinacoteca), a Liberdade, Pinheiros, o Ibirapuera, as marginais e o Pico do Jaraguá.</p>
<p>O horário e o clima seguem São Paulo em tempo real, e um chat ao vivo conecta quem está jogando agora. Para jogar, ative o JavaScript.</p>
</main></noscript>'''
s, n = re.subn(r'(<body[^>]*>)', r'\1' + nos.replace('\\', '\\\\'), s, count=1); assert n == 1
open('site/index.html', 'w').write(s)
open('site/robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {U}sitemap.xml\n')
open('site/sitemap.xml', 'w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{U}</loc><changefreq>weekly</changefreq><priority>1.0</priority></url></urlset>\n')
open('site/manifest.webmanifest', 'w').write(json.dumps({"name": "Paulistando", "short_name": "Paulistando", "lang": "pt-BR",
  "start_url": "/", "display": "standalone", "orientation": "any", "background_color": "#0a0a1e", "theme_color": "#1b1f4b",
  "icons": [{"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"}]}, ensure_ascii=False, indent=1))
print('site ok')
