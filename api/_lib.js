// Pezzi comuni alle funzioni del sito: salvataggio su Supabase (chiave pubblica, la tabella accetta solo inserimenti)
// ed email con Resend. Le chiavi segrete stanno nelle variabili d'ambiente di Vercel, mai qui.
const SB_URL = "https://mcnkngiumvcdpnplyeoj.supabase.co";
const SB_KEY = "sb_publishable_lLT3fnWcZe8Wm-dkQVL1Hg_ZAlwMc7q";
const TO = process.env.MAIL_TO || "info.fortyeightstudio@gmail.com";
const FROM = process.env.MAIL_FROM || "Forty Eight <onboarding@resend.dev>";

const txt = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "") || null;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") try { return JSON.parse(req.body); } catch { return {}; }
  return {};
}

async function salva(tabella, riga) {
  const r = await fetch(`${SB_URL}/rest/v1/${tabella}`, {
    method: "POST",
    headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(riga),
  });
  if (r.ok) return { ok: true };
  const t = await r.text();
  return { ok: false, status: r.status, preso: r.status === 409 || /23505|duplicate/.test(t), errore: t.slice(0, 300) };
}

// righe: [[etichetta, valore], ...]; quelle vuote non compaiono
async function avvisa(oggetto, titolo, righe, contatto) {
  const key = process.env.RESEND_KEY;
  if (!key) return false;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0D0E12">
<p style="font-size:22px;font-weight:900;margin:0 0 16px">${esc(titolo)}</p>
<table cellpadding="6" style="border-collapse:collapse">${righe.filter(r => r[1]).map(([k, v]) =>
    `<tr><td style="color:#777;vertical-align:top">${esc(k)}</td><td style="white-space:pre-wrap"><b>${esc(v)}</b></td></tr>`).join("")}</table>
<p style="color:#999;font-size:12px;margin-top:24px">fortyeightstudio.it</p></div>`;
  const testo = titolo + "\n\n" + righe.filter(r => r[1]).map(([k, v]) => `${k}: ${v}`).join("\n");
  const mail = { from: FROM, to: [TO], subject: oggetto, html, text: testo };
  if (contatto && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contatto)) mail.reply_to = contatto;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify(mail),
    });
    if (!r.ok) console.error("resend", r.status, await r.text());
    return r.ok;
  } catch (e) { console.error("resend", e); return false; }
}

module.exports = { txt, body, salva, avvisa };
