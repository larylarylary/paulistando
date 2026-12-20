// Servidor de tempo real do Paulistando: um único salão global (chat + presença).
// Nada é salvo: mensagens e posições só existem enquanto as pessoas estão conectadas.
import { DurableObject } from "cloudflare:workers";
import { BAD, LIMITES as LIM } from "./moderacao.js";

const ORIGINS = ["https://paulistando.com", "https://www.paulistando.com", "https://paulistando.pages.dev"];
const MAX_CONN = 300;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get("Origin") || "";
    const okOrigin = ORIGINS.includes(origin) || /^https:\/\/[a-z0-9-]+\.paulistando\.pages\.dev$/.test(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    if (url.pathname === "/clima") return clima(okOrigin ? origin : ORIGINS[0]);
    if (url.pathname !== "/ws") return new Response("paulistando rt", { status: 200 });
    if (!okOrigin) return new Response("origin not allowed", { status: 403 });
    if (req.headers.get("Upgrade") !== "websocket") return new Response("expected websocket", { status: 426 });
    return env.ROOM.get(env.ROOM.idFromName("global")).fetch(req);
  },
};

// Clima observado: boletim METAR de Congonhas (SBSP), com Campo de Marte (SBMT) de reserva.
let wxCache = null;
async function clima(allow) {
  const h = { "content-type": "application/json", "access-control-allow-origin": allow, "cache-control": "public, max-age=300", vary: "Origin" };
  if (wxCache && Date.now() - wxCache.got < 10 * 60e3) return new Response(JSON.stringify(wxCache.d), { headers: h });
  try {
    const r = await fetch("https://aviationweather.gov/api/data/metar?ids=SBSP,SBMT&format=json", { cf: { cacheTtl: 300 } });
    const list = await r.json();
    const m = list.find((x) => x.icaoId === "SBSP") || list[0];
    if (!m) throw new Error("sem metar");
    const wx = String(m.wxString || ""), cov = (m.clouds || []).map((c) => c.cover);
    const cond = /TS/.test(wx) ? "tempestade" : /(SH|\+)?RA/.test(wx) ? "chuva" : /DZ/.test(wx) ? "garoa" : cov.some((c) => c === "OVC" || c === "BKN") ? "nublado" : "sol";
    const desc = { sol: cov.length ? "sol entre nuvens" : "céu limpo", nublado: "nublado", garoa: "garoa", chuva: /-RA/.test(wx) ? "chuva fraca" : "chuva", tempestade: "tempestade" }[cond];
    const d = { cond, desc, temp: m.temp, at: m.reportTime, fonte: m.icaoId };
    wxCache = { d, got: Date.now() };
    return new Response(JSON.stringify(d), { headers: h });
  } catch (e) {
    return new Response(JSON.stringify({ erro: "indisponivel" }), { status: 503, headers: h });
  }
}

// ---- moderação do chat ----
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[0@]/g, "o").replace(/[1!|]/g, "i").replace(/3/g, "e").replace(/4/g, "a").replace(/5\$/g, "s");
const BADN = BAD.map((w) => norm(w));
function filtra(t) {
  t = t.replace(/\b(?:https?:\/\/|www\.)\S+/gi, "[link removido]").replace(/\b\S+\.(?:com|net|org|br|io|gg|ly|xyz|me)(?:\/\S*)?\b/gi, "[link removido]");
  return t.split(/(\s+)/).map((tok) => { const n = norm(tok).replace(/[^a-z]/g, ""); return n && BADN.some((b) => n === b.replace(/[^a-z]/g, "") || (b.length >= 5 && n.includes(b.replace(/[^a-z]/g, "")))) ? "*".repeat(Math.min(6, tok.length)) : tok; }).join("");
}
const clean = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").slice(0, max) : "");

export class Room extends DurableObject {
  async fetch(req) {
    if (this.ctx.getWebSockets().length >= MAX_CONN) return new Response("full", { status: 503 });
    const [client, server] = Object.values(new WebSocketPair());
    const id = crypto.randomUUID().slice(0, 12);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id, p: null, lastChat: 0, lastPres: 0, presN: 0 });
    const peers = this.ctx.getWebSockets().map((ws) => ws.deserializeAttachment()).filter((a) => a && a.p && a.id !== id).map((a) => ({ id: a.id, p: a.p }));
    server.send(JSON.stringify({ type: "hello", id, peers }));
    return new Response(null, { status: 101, webSocket: client });
  }
  broadcast(msg, except) {
    const s = JSON.stringify(msg);
    for (const ws of this.ctx.getWebSockets()) if (ws !== except) { try { ws.send(s); } catch (_) {} }
  }
  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 2000) return;
    let m; try { m = JSON.parse(raw); } catch (_) { return; }
    const a = ws.deserializeAttachment(); if (!a) return;
    const now = Date.now();
    if (m.type === "presence" && m.p && typeof m.p === "object") {
      if (now - a.lastPres < 80) return;
      a.lastPres = now;
      const p = m.p;
      a.p = { n: filtra(clean(p.n, 16)), at: clean(p.at, 16), av: p.av && typeof p.av === "object" ? Object.fromEntries(Object.entries(p.av).slice(0, 14).map(([k, v]) => [clean(k, 10), clean(v, 12)])) : {},
        moving: p.moving === true, sg: Number.isInteger(p.sg) ? p.sg : 0, sn: clean(p.sn, 16), x: Number.isFinite(p.x) ? Math.round(p.x) : 160, sit: Number.isInteger(p.sit) ? p.sit : null, dir: p.dir === -1 ? -1 : 1, em: clean(p.em, 8) || null };
      ws.serializeAttachment(a);
      this.broadcast({ type: "peer", id: a.id, p: a.p }, ws);
    } else if (m.type === "chat") {
      let t = clean(m.t, 280).trim(); if (!t || now - a.lastChat < LIM.intervaloMs) return;
      if (a.muteUntil && now < a.muteUntil) { try { ws.send(JSON.stringify({ type: "sys", t: "Calma: você mandou mensagens demais. Tente de novo em instantes." })); } catch (_) {} return; }
      a.win = (a.win || []).filter((x) => now - x < LIM.janelaMs); a.win.push(now);
      if (a.win.length > LIM.maxNaJanela) { a.muteUntil = now + LIM.pausaMs; a.win = []; ws.serializeAttachment(a); try { ws.send(JSON.stringify({ type: "sys", t: "Muitas mensagens seguidas: chat pausado por 1 minuto." })); } catch (_) {} return; }
      const key = norm(t); if (key === a.lastT && now - a.lastChat < LIM.repeticaoMs) { a.rep = (a.rep || 0) + 1; if (a.rep >= LIM.maxRepeticoes) { ws.serializeAttachment(a); return; } } else a.rep = 0;
      a.lastT = key; a.lastChat = now; ws.serializeAttachment(a);
      t = filtra(t);
      this.broadcast({ type: "chat", id: a.id, n: filtra(clean(m.n, 16)) || "Alguém", t });
    } else if (m.type === "ping") {
      try { ws.send('{"type":"pong"}'); } catch (_) {}
    }
  }
  async webSocketClose(ws) { this.leave(ws); }
  async webSocketError(ws) { this.leave(ws); }
  leave(ws) { const a = ws.deserializeAttachment(); if (a) this.broadcast({ type: "leave", id: a.id }, ws); try { ws.close(1000, "bye"); } catch (_) {} }
}
