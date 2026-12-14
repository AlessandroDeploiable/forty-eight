// Modulo «Parti adesso»: salva la richiesta e manda un'email a Forty Eight.
const { txt, body, salva, avvisa } = require("./_lib");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const b = await body(req);
  if (b.sito) return res.status(200).json({ ok: true }); // campo trappola per i bot
  const r = {
    nome: txt(b.nome, 80), contatto: txt(b.contatto, 120), azienda: txt(b.azienda, 120), link: txt(b.link, 200),
    note: txt(b.note, 1000), attivita: txt(b.attivita, 60), serve: txt(b.serve, 60), quando: txt(b.quando, 60), pagina: txt(b.pagina, 40),
  };
  if (!r.nome || !r.contatto || r.contatto.length < 6) return res.status(400).json({ ok: false, errore: "dati" });
  const s = await salva("richieste", r);
  if (!s.ok) { console.error("richieste", s.status, s.errore); return res.status(502).json({ ok: false }); }
  const mail = await avvisa(
    `Nuova richiesta · ${r.nome}${r.azienda ? " · " + r.azienda : ""}`,
    "Nuova richiesta dal sito",
    [["Nome", r.nome], ["Contatto", r.contatto], ["Attività e città", r.azienda], ["Sito o Instagram", r.link],
     ["Che attività", r.attivita], ["Cosa serve", r.serve], ["Per quando", r.quando], ["Due righe", r.note], ["Dalla pagina", r.pagina]],
    r.contatto);
  res.status(200).json({ ok: true, mail });
};
